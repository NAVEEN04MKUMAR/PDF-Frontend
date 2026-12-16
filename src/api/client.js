import axios from 'axios';

/** Base URL of the PDF-Backend API (without the /api suffix). */
export const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5002').replace(/\/+$/, '');

/** Shared axios instance: every request goes to `${API_URL}/api/...`. */
const api = axios.create({ baseURL: `${API_URL}/api` });

/** Turns an axios error into a message the user can read. */
export function getErrorMessage(error) {
  if (error.response?.data?.message) return error.response.data.message;
  if (error.response) return `Request failed with status ${error.response.status}.`;
  if (error.request) return `Cannot reach the API at ${API_URL}. Is the backend running?`;
  return error.message || 'Something went wrong.';
}

/** Builds multipart form data; arrays become repeated fields, undefined/empty values are skipped. */
export function toFormData(fields) {
  const form = new FormData();
  Object.entries(fields).forEach(([name, value]) => {
    if (value === undefined || value === null || value === '') return;
    if (Array.isArray(value)) value.forEach((item) => form.append(name, item));
    else form.append(name, value);
  });
  return form;
}

export default api;
