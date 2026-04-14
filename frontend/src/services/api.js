import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Token qo'shish
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const login = (data) => api.post('/auth/login/', data);
export const register = (data) => api.post('/auth/register/', data);
export const getProfile = () => api.get('/auth/profile/');

// Groups
export const getGroups = () => api.get('/groups/');
export const getGroup = (id) => api.get(`/groups/${id}/`);
export const createGroup = (data) => api.post('/groups/', data);
export const updateGroup = (id, data) => api.put(`/groups/${id}/`, data);
export const deleteGroup = (id) => api.delete(`/groups/${id}/`);

// Subjects
export const getSubjects = () => api.get('/subjects/');
export const getSubject = (id) => api.get(`/subjects/${id}/`);
export const createSubject = (data) => api.post('/subjects/', data);
export const updateSubject = (id, data) => api.put(`/subjects/${id}/`, data);
export const deleteSubject = (id) => api.delete(`/subjects/${id}/`);

// Teachers
export const getTeachers = () => api.get('/teachers/');
export const getTeacher = (id) => api.get(`/teachers/${id}/`);
export const createTeacher = (data) => api.post('/teachers/', data);
export const updateTeacher = (id, data) => api.put(`/teachers/${id}/`, data);
export const deleteTeacher = (id) => api.delete(`/teachers/${id}/`);

// Classrooms
export const getClassrooms = () => api.get('/classrooms/');
export const getClassroom = (id) => api.get(`/classrooms/${id}/`);
export const createClassroom = (data) => api.post('/classrooms/', data);
export const updateClassroom = (id, data) => api.put(`/classrooms/${id}/`, data);
export const deleteClassroom = (id) => api.delete(`/classrooms/${id}/`);

// Schedule
export const getSchedule = (groupId, weekNumber) => api.get(`/groups/${groupId}/get_schedule/?week=${weekNumber}`);
export const generateSchedule = (groupId, weekNumber) => api.post(`/groups/${groupId}/generate_schedule/`, { week_number: weekNumber });

export default api;