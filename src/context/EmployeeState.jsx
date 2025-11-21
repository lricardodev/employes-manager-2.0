import { useEffect, useReducer, useState, useCallback, useMemo } from "react";
import { EmployeeContext } from "./EmployeeContext";
import { POST_EMPLOYEE, POST_USER, PUT_EMPLOYEE, PUT_USER, SET_EMPLOYEES, SET_USER, DELETE_EMPLOYEE } from "./types";
import { generateId } from "../utils/idGenerator";
import { reductor } from "./reducer";
import { initialState } from "./initialState";
import { employeeService } from "../services/employeeService";
import { userService } from "../services/userService";
import { areaService } from "../services/areaService";

export const EmployeeProvider = ({ children }) => {
  const randomId = generateId();
  const [state, dispatch] = useReducer(reductor, initialState(randomId));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchEmployees = useCallback(async () => {
    setLoading(true);
    setError(null);
    const { data, error: fetchError } = await employeeService.getAll();
    if (fetchError) {
      setError(fetchError);
    } else {
      dispatch({ type: SET_EMPLOYEES, payload: data });
    }
    setLoading(false);
  }, []);

  const fetchUserById = useCallback(async (id) => {
    if (!id) return;
    setLoading(true);
    setError(null);
    const { data, error: fetchError } = await userService.getById(id);
    if (fetchError) {
      setError(fetchError);
    } else {
      dispatch({ type: SET_USER, payload: data });
    }
    setLoading(false);
  }, []);

  const createEmployee = useCallback(async (employee) => {
    setLoading(true);
    setError(null);
    const { data, error: createError } = await employeeService.create(employee);
    if (createError) {
      setError(createError);
      setLoading(false);
      return { success: false, error: createError };
    }
    dispatch({ type: POST_EMPLOYEE, payload: data });
    setLoading(false);
    return { success: true, data };
  }, []);

  const createUser = useCallback(async (user) => {
    setLoading(true);
    setError(null);
    const { data, error: createError } = await userService.create(user);
    if (createError) {
      setError(createError);
      setLoading(false);
      return { success: false, error: createError };
    }
    dispatch({ type: POST_USER, payload: data });
    setLoading(false);
    return { success: true, data };
  }, []);

  const updateEmployee = useCallback(async (id, employeeData) => {
    setLoading(true);
    setError(null);
    const { data, error: updateError } = await employeeService.update(id, employeeData);
    if (updateError) {
      setError(updateError);
      setLoading(false);
      return { success: false, error: updateError };
    }
    dispatch({ type: PUT_EMPLOYEE, payload: data });
    setLoading(false);
    return { success: true, data };
  }, []);

  const updateUser = useCallback(async (id, userData) => {
    setLoading(true);
    setError(null);
    const { data, error: updateError } = await userService.update(id, userData);
    if (updateError) {
      setError(updateError);
      setLoading(false);
      return { success: false, error: updateError };
    }
    dispatch({ type: PUT_USER, payload: data });
    setLoading(false);
    return { success: true, data };
  }, []);

  const deleteEmployee = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    const { error: deleteError } = await employeeService.delete(id);
    if (deleteError) {
      setError(deleteError);
      setLoading(false);
      return { success: false, error: deleteError };
    }
    dispatch({ type: DELETE_EMPLOYEE, payload: id });
    setLoading(false);
    return { success: true };
  }, []);

  const deleteUserById = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    const { error: deleteError } = await userService.delete(id);
    if (deleteError) {
      setError(deleteError);
      setLoading(false);
      return { success: false, error: deleteError };
    }
    setLoading(false);
    return { success: true };
  }, []);

  useEffect(() => {
    fetchEmployees();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value = useMemo(() => ({
    ...state,
    loading,
    error,
    fetchEmployees,
    fetchUserById,
    createEmployee,
    createUser,
    updateEmployee,
    updateUser,
    deleteEmployee,
    deleteUserById,
    getAreas: areaService.getAll,
  }), [state, loading, error, fetchEmployees, fetchUserById, createEmployee, createUser, updateEmployee, updateUser, deleteEmployee, deleteUserById]);

  return (
    <EmployeeContext.Provider value={value}>
      {children}
    </EmployeeContext.Provider>
  );
};
