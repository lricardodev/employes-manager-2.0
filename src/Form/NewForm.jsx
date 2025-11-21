import React, { useContext, useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import { ButtonContainer, StyledButton, StyledModal } from "../styles/NewForm.styles";
import { FormContainer } from "../styles/EmployeeFormContainer.styles";
import { EmployeeContext } from "../context/EmployeeContext";
import { EmployeeForm } from "../components/forms/EmployeeForm";
import { useTheme } from "../context/ThemeContext";

export const NewForm = () => {
  const { createEmployee, createUser, fetchEmployees } = useContext(EmployeeContext);
  const { themeMode } = useTheme();
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(!open);
  };

  const handleSubmit = async ({ employee, user }) => {
    const employeeResult = await createEmployee(employee);
    if (employeeResult.success && employee.empSystemAccess) {
      await createUser({ ...user, id: employeeResult.data.id });
    }
    await fetchEmployees();
    setOpen(false);
  };

  return (
    <>
      <ButtonContainer>
        <StyledButton
          onClick={handleOpen}
          variant="contained"
          startIcon={<AddIcon />}
          themeMode={themeMode}
        >
          Agregar Empleado
        </StyledButton>
      </ButtonContainer>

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
            onSubmit={handleSubmit}
            onCancel={handleOpen}
            title="Agregar Empleado"
          />
        </FormContainer>
      </StyledModal>
    </>
  );
};
