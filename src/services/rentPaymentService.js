import api from "../api/api";

export const createRentPayment = (leaseId, data) =>
  api.post("/rent-payments/save", data, { params: { leaseId } });
export const getRentPaymentsOfTenant = (tenantCode) =>
  api.get(`/rent-payments/tenant/${tenantCode}`);
export const deleteRentPayment = (id) =>
  api.delete(`/rent-payments/delete/${id}`);