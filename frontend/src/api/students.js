import api from './axios.js';

export const getStudents = (page = 1, limit = 10) =>
  api.get(`/students?page=${page}&limit=${limit}`);

export const getStudentById = (id) =>
  api.get(`/students/${id}`);

export const createStudent = (data) =>
  api.post('/students', data);

export const updateStudent = (id, data) =>
  api.put(`/students/${id}`, data);

export const deleteStudent = (id) =>
  api.delete(`/students/${id}`);
