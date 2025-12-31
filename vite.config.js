export default {
  server: {
    proxy: {
      "/register": "http://localhost:5000",
      "/login": "http://localhost:5000",
      "/dentists": "http://localhost:5000",
      "/appointments": "http://localhost:5000",
      "/admin": "http://localhost:5000"
    }
  }
};