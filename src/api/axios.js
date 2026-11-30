// Instance Axios unique pour toute l'application.
// Grâce à baseURL, on écrit api.get('/books') au lieu de l'adresse complète.
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001',
});

export default api;
