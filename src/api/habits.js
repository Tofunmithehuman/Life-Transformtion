import axios from 'axios';

const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api`,
  timeout: 8000,
});

export const fetchToday = (date) =>
  api.get('/habits/today', { params: { date } }).then((r) => r.data);

export const toggleHabit = (date, habitId) =>
  api.post('/habits/toggle', { date, habitId }).then((r) => r.data);

export const resetDay = (date) =>
  api.delete('/habits/reset', { params: { date } }).then((r) => r.data);

export const fetchHistory = (days = 30) =>
  api.get('/habits/history', { params: { days } }).then((r) => r.data);

export default api;
