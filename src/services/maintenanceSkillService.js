
import api from "../api/api";

export const getAllMaintenanceSkills = () => api.get("/maintenance-skills/all");
export const createMaintenanceSkill = (data) => api.post("/maintenance-skills/save", data);
export const updateMaintenanceSkill = (id, data) => api.put(`/maintenance-skills/update/${id}`, data);
export const deleteMaintenanceSkill = (id) => api.delete(`/maintenance-skills/delete/${id}`);
