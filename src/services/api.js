import axios from 'axios';
import { courses } from './data';

export const apiClient = axios.create({
  baseURL: '/',
  timeout: 500
});

export const fetchCourses = async () => {
  return Promise.resolve({ data: courses });
};

export const fetchCourseById = async (courseId) => {
  const target = courses.find((course) => course.id === courseId);
  return Promise.resolve({ data: target || null });
};
