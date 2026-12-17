import api from "../api/api";

export const getAllTenants = () => api.get("/tenants/all");
export const createTenant = (data) => api.post("/tenants/save", data);
export const updateTenant = (id, data) => api.put(`/tenants/update/${id}`, data);
export const deleteTenant = (id) => api.delete(`/tenants/delete/${id}`);
export const searchTenantsByLastName = (text) =>
  api.get("/tenants/by-last-name", { params: { lastName: text } });
export const getTenantsOfCaretaker = (caretakerId) =>
  api.get(`/tenants/of-caretaker/${caretakerId}`);