import api from './axios.js';

export const addMarks = (data) =>
  api.post('/marks', data);

export const updateMarks = (id, data) =>
  api.put(`/marks/${id}`, data);

export const deleteMarks = (id) =>
  api.delete(`/marks/${id}`);
