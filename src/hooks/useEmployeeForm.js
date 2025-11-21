import { useState } from "react";
import { generateId } from "../utils/idGenerator";

export const useEmployeeForm = (initialEmployee = null) => {
  const [employee, setEmployee] = useState(() => {
    if (initialEmployee) {
      return {
        id: initialEmployee.id,
        empName: initialEmployee.empName || "",
        empFirstName: initialEmployee.empFirstName || "",
        empLastName: initialEmployee.empLastName || "",
        empSystemAccess: initialEmployee.empSystemAccess || false,
        // Información Personal
        empBirthDate: initialEmployee.empBirthDate || "",
        empGender: initialEmployee.empGender || "",
        empMaritalStatus: initialEmployee.empMaritalStatus || "",
        empIdentification: initialEmployee.empIdentification || "",
        // Información de Contacto
        empEmail: initialEmployee.empEmail || "",
        empPhone: initialEmployee.empPhone || "",
        empMobile: initialEmployee.empMobile || "",
        empEmergencyContact: initialEmployee.empEmergencyContact || "",
        empEmergencyPhone: initialEmployee.empEmergencyPhone || "",
        // Dirección
        empAddress: initialEmployee.empAddress || "",
        empCity: initialEmployee.empCity || "",
        empState: initialEmployee.empState || "",
        empZipCode: initialEmployee.empZipCode || "",
        empCountry: initialEmployee.empCountry || "",
        // Información Laboral
        empHireDate: initialEmployee.empHireDate || "",
        empEndDate: initialEmployee.empEndDate || "",
        empStatus: initialEmployee.empStatus || "active",
        empContractType: initialEmployee.empContractType || "",
        empSalary: initialEmployee.empSalary || "",
        empCurrency: initialEmployee.empCurrency || "USD",
        empWorkSchedule: initialEmployee.empWorkSchedule || "full-time",
        empWorkLocation: initialEmployee.empWorkLocation || "office",
        empEmployeeNumber: initialEmployee.empEmployeeNumber || "",
        empPosition: initialEmployee.empPosition || "",
        empDepartment: initialEmployee.empDepartment || "",
        empArea: initialEmployee.empArea || "",
        empManager: initialEmployee.empManager || "",
        empLevel: initialEmployee.empLevel || "",
      };
    }
    return {
      id: generateId(),
      empName: "",
      empFirstName: "",
      empLastName: "",
      empSystemAccess: false,
      // Información Personal
      empBirthDate: "",
      empGender: "",
      empMaritalStatus: "",
      empIdentification: "",
      // Información de Contacto
      empEmail: "",
      empPhone: "",
      empMobile: "",
      empEmergencyContact: "",
      empEmergencyPhone: "",
      // Dirección
      empAddress: "",
      empCity: "",
      empState: "",
      empZipCode: "",
      empCountry: "",
      // Información Laboral
      empHireDate: "",
      empEndDate: "",
      empStatus: "active",
      empContractType: "",
      empSalary: "",
      empCurrency: "USD",
      empWorkSchedule: "full-time",
      empWorkLocation: "office",
      empEmployeeNumber: "",
      empPosition: "",
      empDepartment: "",
      empArea: "",
      empManager: "",
      empLevel: "",
    };
  });

  const [user, setUser] = useState(() => {
    if (initialEmployee?.user) {
      return {
        id: initialEmployee.user.id || initialEmployee.id,
        usrEmail: initialEmployee.user.usrEmail || "",
        usrName: initialEmployee.user.usrName || "",
        usrPassword: initialEmployee.user.usrPassword || "",
        usrAreas: initialEmployee.user.usrAreas || [],
      };
    }
    return {
      id: initialEmployee?.id || generateId(),
      usrEmail: "",
      usrName: "",
      usrPassword: "",
      usrAreas: [],
    };
  });

  const [systemAccess, setSystemAccess] = useState(
    initialEmployee?.empSystemAccess || false
  );

  const handleEmployeeChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEmployee((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleUserChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSystemAccessToggle = () => {
    const newValue = !systemAccess;
    setSystemAccess(newValue);
    setEmployee((prev) => ({
      ...prev,
      empSystemAccess: newValue,
    }));
  };

  const resetForm = () => {
    setEmployee({
      id: generateId(),
      empName: "",
      empFirstName: "",
      empLastName: "",
      empSystemAccess: false,
      empBirthDate: "",
      empGender: "",
      empMaritalStatus: "",
      empIdentification: "",
      empEmail: "",
      empPhone: "",
      empMobile: "",
      empEmergencyContact: "",
      empEmergencyPhone: "",
      empAddress: "",
      empCity: "",
      empState: "",
      empZipCode: "",
      empCountry: "",
      empHireDate: "",
      empEndDate: "",
      empStatus: "active",
      empContractType: "",
      empSalary: "",
      empCurrency: "USD",
      empWorkSchedule: "full-time",
      empWorkLocation: "office",
      empEmployeeNumber: "",
      empPosition: "",
      empDepartment: "",
      empArea: "",
      empManager: "",
      empLevel: "",
    });
    setUser({
      id: generateId(),
      usrEmail: "",
      usrName: "",
      usrPassword: "",
      usrAreas: [],
    });
    setSystemAccess(false);
  };

  return {
    employee,
    user,
    systemAccess,
    handleEmployeeChange,
    handleUserChange,
    handleSystemAccessToggle,
    resetForm,
  };
};

