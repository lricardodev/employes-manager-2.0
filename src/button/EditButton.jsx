import React, { useContext, useEffect, useState } from "react";
import { Tooltip } from "@mui/material";
import ModeEditIcon from "@mui/icons-material/ModeEdit";
import { StyledIconButton, StyledModal } from "../styles/EditButton.styles";
import { FormContainer } from "../styles/EmployeeFormContainer.styles";
import { EmployeeContext } from "../context/EmployeeContext";
import { EmployeeForm } from "../components/forms/EmployeeForm";
import { userService } from "../services/userService";
import { useTheme } from "../context/ThemeContext";

export const EditButton = ({ employee }) => {
  const { updateEmployee, updateUser, fetchEmployees } = useContext(EmployeeContext);
  const { themeMode } = useTheme();
  const [open, setOpen] = useState(false);
  const [initialUser, setInitialUser] = useState(null);

  useEffect(() => {
    const loadUser = async () => {
      if (employee?.id && employee?.empSystemAccess) {
        const { data } = await userService.getById(employee.id);
        setInitialUser(data);
      }
    };
    if (open) {
      loadUser();
    }
  }, [open, employee]);

  const handleOpen = (e) => {
    if (e) {
      e.stopPropagation();
    }
    setOpen(!open);
  };

  const handleSubmit = async ({ employee: employeeData, user }) => {
    await updateEmployee(employee.id, employeeData);
    if (employeeData.empSystemAccess) {
      await updateUser(employee.id, user);
    }
    await fetchEmployees();
    setOpen(false);
  };

  const initialEmployee = initialUser
    ? { ...employee, user: initialUser }
    : employee;

  return (
    <>
      <Tooltip title="Editar empleado" arrow>
        <StyledIconButton onClick={handleOpen} themeMode={themeMode}>
          <ModeEditIcon sx={{ fontSize: { xs: "1.2rem", md: "1.4rem" } }} />
        </StyledIconButton>
      </Tooltip>

      <StyledModal
        open={open}
        onClose={handleOpen}
        sx={{
          "& .MuiBackdrop-root": {
            backgroundColor: themeMode === "light" ? "rgba(0, 0, 0, 0.5)" : "rgba(0, 0, 0, 0.8)",
          },
        }}
      >
        <FormContainer themeMode={themeMode}>
          <EmployeeForm
            initialEmployee={initialEmployee}
            onSubmit={handleSubmit}
            onCancel={handleOpen}
            title="Editar Empleado"
          />
        </FormContainer>
      </StyledModal>
    </>
  );
};
