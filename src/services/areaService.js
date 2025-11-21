import { api } from "../config/api";

export const areaService = {
  getAll: async () => {
    try {
      const response = await api.get("/areas");
      return { data: response.data, error: null };
    } catch (error) {
      console.error("Error fetching areas:", error);
      return { data: [], error: error.message || "Error al obtener áreas" };
    }
  },

  getById: async (id) => {
    try {
      const response = await api.get(`/areas/${id}`);
      return { data: response.data, error: null };
    } catch (error) {
      console.error(`Error fetching area with id ${id}:`, error);
      return { data: null, error: error.message || "Error al obtener área" };
    }
  },

  create: async (area) => {
    try {
      const response = await api.post("/areas", area);
      return { data: response.data, error: null };
    } catch (error) {
      console.error("Error creating area:", error);
      return { data: null, error: error.message || "Error al crear área" };
    }
  },

  update: async (id, area) => {
    try {
      const response = await api.put(`/areas/${id}`, area);
      return { data: response.data, error: null };
    } catch (error) {
      console.error(`Error updating area with id ${id}:`, error);
      return { data: null, error: error.message || "Error al actualizar área" };
    }
  },

  delete: async (id) => {
    try {
      await api.delete(`/areas/${id}`);
      return { error: null };
    } catch (error) {
      console.error(`Error deleting area with id ${id}:`, error);
      return { error: error.message || "Error al eliminar área" };
    }
  },
};

