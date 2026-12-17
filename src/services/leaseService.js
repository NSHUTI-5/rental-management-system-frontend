import api from "../api/api";

export const getAllLeases = () => api.get("/leases/all");
export const getLeaseById = (id) => api.get(`/leases/${id}`);
export const getLeasesByStatus = (status) =>
  api.get("/leases/by-status", { params: { status } });
export const getLeasesBetween = (start, end) =>
  api.get("/leases/between", { params: { start, end } });
export const getLeaseStatsByStatus = () => api.get("/leases/stats/by-status");
export const createLease = (data) => api.post("/leases/save", data);
export const updateLeaseStatus = (id, status) =>
  api.patch(`/leases/${id}/status`, null, { params: { status } });
export const deleteLease = (id) => api.delete(`/leases/delete/${id}`);