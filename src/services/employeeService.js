import { api } from "../config/api";

export const employeeService = {
  getAll: async () => {
    try {
      const response = await api.get("/employees");
      return { data: response.data, error: null };
    } catch (error) {
      console.error("Error fetching employees:", error);
      return { data: [], error: error.message || "Error al obtener empleados" };
    }
  },

  getById: async (id) => {
    try {
      const response = await api.get(`/employees/${id}`);
      return { data: response.data, error: null };
    } catch (error) {
      console.error(`Error fetching employee with id ${id}:`, error);
      return { data: null, error: error.message || "Error al obtener empleado" };
    }
  },

  create: async (employee) => {
    try {
      const response = await api.post("/employees", employee);
      return { data: response.data, error: null };
    } catch (error) {
      console.error("Error creating employee:", error);
      return { data: null, error: error.message || "Error al crear empleado" };
    }
  },

  update: async (id, employee) => {
    try {
      const response = await api.put(`/employees/${id}`, employee);
      return { data: response.data, error: null };
    } catch (error) {
      console.error(`Error updating employee with id ${id}:`, error);
      return { data: null, error: error.message || "Error al actualizar empleado" };
    }
  },

  delete: async (id) => {
    try {
      await api.delete(`/employees/${id}`);
      return { error: null };
    } catch (error) {
      console.error(`Error deleting employee with id ${id}:`, error);
      return { error: error.message || "Error al eliminar empleado" };
    }
  },
};

