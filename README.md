# Backend — Dental Clinic

## Environment
Copy `.env.example` to `.env` and fill values (or set env vars):

- `DATABASE_URL` – optional (e.g. `mysql://user:pass@host:port/dbname`)
- `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` – connection parts if not using `DATABASE_URL`
- `JWT_SECRET` – secret for signing auth tokens
- `PORT` – server port (default 3000)

## Setup

1. Install dependencies:
   ```bash
   cd backend
   npm install
   ```

2. Run migrations (creates tables and ensures `role` column):
   ```bash
   npm run migrate
   ```

3. Start server:
   ```bash
   node server.js
   ```

4. Health check / DB test:
   - GET `/db-check` should return `{ ok: true }` when DB is reachable.

Seeding the DB from the SQL dump

- The repository includes a SQL dump at `backend/dental_clinic.sql` with sample data.
- To import the dump run (from the `backend` folder):

  ```bash
  npm run seed
  ```

This runs `backend/scripts/import_sql.js` which executes the SQL file against the configured database (supports `DATABASE_URL` or `DB_HOST`/`DB_USER`/etc.).

Seeded test accounts (for development):

- Admin: **admin@clinic.com** / **Admin@1234** (role: admin)
- Patient: **john@example.com** / **Patient@123** (role: patient)

Use these credentials to log in via the frontend or via the API.

