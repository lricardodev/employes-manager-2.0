import React, { useState, useContext } from "react";
import { DialogContentText, Tooltip } from "@mui/material";
import PersonRemoveIcon from "@mui/icons-material/PersonRemove";
import {
  StyledIconButton,
  StyledDialog,
  StyledDialogTitle,
  StyledDialogContent,
  StyledDialogActions,
  CancelButton,
  DeleteButtonStyled,
} from "../styles/DeleteButton.styles";
import { EmployeeContext } from "../context/EmployeeContext";
import { useTheme } from "../context/ThemeContext";
import { lightTheme, darkTheme } from "../theme/theme";

export const DeleteButton = ({ employee }) => {
  const [open, setOpen] = useState(false);
  const { deleteEmployee, deleteUserById, fetchEmployees } = useContext(EmployeeContext);
  const { themeMode } = useTheme();
  const theme = themeMode === "light" ? lightTheme : darkTheme;

  const handleOpen = (e) => {
    if (e) {
      e.stopPropagation();
    }
    setOpen(!open);
  };

  const handleDelete = async () => {
    try {
      await Promise.all([
        deleteEmployee(employee.id),
        deleteUserById(employee.id),
      ]);
      await fetchEmployees();
      setOpen(false);
    } catch (error) {
      console.error("Error deleting:", error);
    }
  };

  return (
    <>
      <Tooltip title="Eliminar empleado" arrow>
        <StyledIconButton onClick={handleOpen} themeMode={themeMode}>
          <PersonRemoveIcon sx={{ fontSize: { xs: "1.2rem", md: "1.4rem" } }} />
        </StyledIconButton>
      </Tooltip>
      <StyledDialog open={open} onClose={handleOpen} themeMode={themeMode}>
        <StyledDialogTitle themeMode={themeMode}>Confirmar Eliminación</StyledDialogTitle>
        <StyledDialogContent themeMode={themeMode}>
          <DialogContentText>
            ¿Estás seguro de que deseas eliminar a{" "}
            <strong style={{ color: theme.colors.text.primary }}>
              {employee.empName} {employee.empFirstName} {employee.empLastName}
            </strong>
            ?
            <br />
            <br />
            Esta acción no se puede deshacer.
          </DialogContentText>
        </StyledDialogContent>
        <StyledDialogActions themeMode={themeMode}>
          <CancelButton onClick={handleOpen} variant="outlined" themeMode={themeMode}>
            Cancelar
          </CancelButton>
          <DeleteButtonStyled onClick={handleDelete} variant="contained" themeMode={themeMode}>
            Eliminar
          </DeleteButtonStyled>
        </StyledDialogActions>
      </StyledDialog>
    </>
  );
};
