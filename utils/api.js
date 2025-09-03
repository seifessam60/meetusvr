import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api-yeshtery.dev.meetusvr.com/v1',
  headers: { 'Content-Type': 'application/json' }
});

export default api;
