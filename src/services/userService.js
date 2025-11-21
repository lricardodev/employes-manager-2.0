import { api } from "../config/api";

export const userService = {
  getById: async (id) => {
    try {
      const response = await api.get(`/users/${id}`);
      return { data: response.data, error: null };
    } catch (error) {
      console.error(`Error fetching user with id ${id}:`, error);
      return { data: null, error: error.message || "Error al obtener usuario" };
    }
  },

  create: async (user) => {
    try {
      const response = await api.post("/users", user);
      return { data: response.data, error: null };
    } catch (error) {
      console.error("Error creating user:", error);
      return { data: null, error: error.message || "Error al crear usuario" };
    }
  },

  update: async (id, user) => {
    try {
      const response = await api.put(`/users/${id}`, user);
      return { data: response.data, error: null };
    } catch (error) {
      console.error(`Error updating user with id ${id}:`, error);
      return { data: null, error: error.message || "Error al actualizar usuario" };
    }
  },

  delete: async (id) => {
    try {
      await api.delete(`/users/${id}`);
      return { error: null };
    } catch (error) {
      console.error(`Error deleting user with id ${id}:`, error);
      return { error: error.message || "Error al eliminar usuario" };
    }
  },
};

