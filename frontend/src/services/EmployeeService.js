import axios from "axios";

const API_URL = "http://localhost:8080/api/employees";

export function getAllEmployees() {
  return axios.get(API_URL);
}

export function addEmployee(employee) {
  return axios.post(API_URL + "/add_employee", employee);
}

export function updateEmployee(id, employee) {
  return axios.put(`${API_URL}/${id}`, employee);
}

export const getEmployeeById = (id) => axios.get(`${API_URL}/${id}`);

export function deleteEmployee(id) {
  return axios.delete(`${API_URL}/${id}`);
}
