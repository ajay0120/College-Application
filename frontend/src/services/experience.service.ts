import api from "./api";

export const experienceService = {
  getAll(params?: Record<string, string | number>) {
    return api.get("/experiences", { params });
  },

  getById(id: string) {
    return api.get(`/experiences/${id}`);
  },

  create(data: unknown) {
    return api.post("/experiences", data);
  },

  update(id: string, data: unknown) {
    return api.put(`/experiences/${id}`, data);
  },

  delete(id: string) {
    return api.delete(`/experiences/${id}`);
  },
};