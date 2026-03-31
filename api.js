import axios from 'axios';

// Create an Axios instance with a dynamic base URL
// Allows Netlify to pass in process.env.VITE_API_URL at build time
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000'
});

export default API;
