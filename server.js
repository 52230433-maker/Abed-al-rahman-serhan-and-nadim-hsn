const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json());

const dbConfig = process.env.DATABASE_URL || {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : undefined,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
};

const db = mysql.createConnection(dbConfig);


db.connect(err => {
  if (err) {
    console.error("DB Failed to connect:", err.message || err);
  } else {
    console.log("Connected to MySQL");
  }
});


app.get('/db-check', (req, res) => {
  db.ping(err => {
    if (err) return res.status(500).json({ ok: false, error: err.message || err });
    res.json({ ok: true });
  });
});


const protect = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Not authorized" });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
};


const adminOnly = (req, res, next) => {
  if (req.user.role !== "admin") return res.status(403).json({ error: "Admins only" });
  next();
};


app.post("/register", async (req, res) => {
  const { name, email, password, role } = req.body;
  const hash = await bcrypt.hash(password, 10);
  db.query("INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)", [name, email, hash, role || 'patient'], err => {
    
    if (err && err.message && err.message.includes("Unknown column 'role'")) {
      db.query("INSERT INTO users (name,email,password) VALUES (?,?,?)", [name, email, hash], err2 => {
        if (err2) return res.status(400).json({ error: "User exists or DB error" });
        return res.json({ message: "Registered!" });
      });
    } else if (err) {
      return res.status(400).json({ error: "User exists or DB error" });
    } else {
      res.json({ message: "Registered!" });
    }
  });
});


app.post("/login", (req, res) => {
  const { email, password } = req.body;
  db.query("SELECT * FROM users WHERE email=?", [email], async (err, r) => {
    if (!r.length) return res.status(404).json({ error: "User not found" });
    const user = r[0];
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ error: "Wrong password" });

    const token = jwt.sign({ id: user.id, name: user.name, role: user.role }, process.env.JWT_SECRET);
    res.json({ message: "Login success", token, user: { id: user.id, name: user.name, role: user.role } });
  });
});


app.get("/dentists", (req, res) => {
  db.query("SELECT * FROM dentists", (e, r) => res.json(r));
});




app.post("/dentists", protect, adminOnly, (req, res) => {
  const { name, specialty } = req.body;
  db.query("INSERT INTO dentists (name, specialty) VALUES (?,?)", [name, specialty], err => {
    if (err) return res.status(400).json({ error: "DB error" });
    res.json({ message: "Dentist added" });
  });
});


app.delete("/dentists/:id", protect, adminOnly, (req, res) => {
  db.query("DELETE FROM dentists WHERE id=?", [req.params.id], err => {
    if (err) return res.status(400).json({ error: "DB error" });
    res.json({ message: "Dentist deleted" });
  });
});


app.post("/appointments", protect, (req, res) => {
  const { dentist_id, date } = req.body;
  db.query("INSERT INTO appointments (user_id, dentist_id, date) VALUES (?,?,?)", [req.user.id, dentist_id, date], err => {
    if (err) return res.status(400).json({ error: "DB error" });
    res.json({ message: "Appointment booked" });
  });
});


app.get("/appointments", protect, (req, res) => {
  db.query(
    `SELECT a.id, u.name AS patient, d.name AS dentist, a.date, a.status
     FROM appointments a
     JOIN users u ON a.user_id = u.id
     JOIN dentists d ON a.dentist_id = d.id`,
    (e, r) => res.json(r)
  );
});

app.delete("/appointments/:id", protect, (req, res) => {
  db.query("DELETE FROM appointments WHERE id=? AND user_id=?", [req.params.id, req.user.id], err => {
    if (err) return res.status(400).json({ error: "DB error" });
    res.json({ message: "Deleted" });
  });
});


app.put("/appointments/:id", protect, adminOnly, (req, res) => {
  db.query("UPDATE appointments SET status=? WHERE id=?", [req.body.status, req.params.id], err => {
    if (err) return res.status(400).json({ error: "DB error" });
    res.json({ message: "Updated" });
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running ${PORT}`));