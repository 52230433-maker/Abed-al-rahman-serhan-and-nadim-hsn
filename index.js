import React from "react";
import ReactDOM from "react-dom/client";
import axios from "axios";
import "./index.css";
import App from "./App";


const token = localStorage.getItem("token");
if (token) axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;


axios.interceptors.request.use(config => {
  const t = localStorage.getItem('token');
  if (t) config.headers = { ...config.headers, Authorization: `Bearer ${t}` };
  return config;
});


axios.interceptors.response.use(
  response => response,
  error => {
    if (error?.response?.status === 401) {
      
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      delete axios.defaults.headers.common['Authorization'];
      
      try { window.alert('Session expired or not authorized. Please log in.'); } catch (e) {}
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);