import api from "../api/api";

export const getAllCaretakers = () => api.get("/caretakers/all");
export const getCaretakerById = (id) => api.get(`/caretakers/${id}`);
export const createCaretaker = (data) => api.post("/caretakers/save", data);
export const updateCaretaker = (id, data) => api.put(`/caretakers/update/${id}`, data);
export const deleteCaretaker = (id) => api.delete(`/caretakers/delete/${id}`);
export const addMaintenanceSkillToCaretaker = (caretakerId, skillId) =>
  api.put(`/caretakers/${caretakerId}/maintenance-skills/${skillId}`);
export const changeCaretakerBuilding = (caretakerId, buildingNumber) =>
  api.patch(`/caretakers/${caretakerId}/building`, null, { params: { buildingNumber } });