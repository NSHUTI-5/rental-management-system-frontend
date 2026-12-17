import api from "../api/api";

export const getAllBuildings = () => api.get("/buildings/all");
export const getFreeBuildings = () => api.get("/buildings/free");
export const createBuilding = (data) => api.post("/buildings/save", data);
export const updateBuilding = (id, data) => api.put(`/buildings/update/${id}`, data);
export const deleteBuilding = (id) => api.delete(`/buildings/delete/${id}`);