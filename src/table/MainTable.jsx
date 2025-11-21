import React, { useContext, useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
  Paper,
  CircularProgress,
  Typography,
  Chip,
} from "@mui/material";
import {
  Container,
  HeaderContainer,
  Title,
  Subtitle,
  StyledAlert,
  StyledTableContainer,
  StyledTableHead,
  StyledHeaderCell,
  StyledTableRow,
  NameCell,
  TextCell,
  ActionsCell,
  EmptyStateContainer,
  LoadingContainer,
  CardsContainer,
} from "../styles/MainTable.styles";
import { EmployeeCard } from "../components/EmployeeCard";
import { EditButton } from "../button/EditButton";
import { NewForm } from "../Form/NewForm";
import { DeleteButton } from "../button/DeleteButton";
import { EmployeeContext } from "../context/EmployeeContext";
import { useTheme } from "../context/ThemeContext";
import { StyledModal, ModalContent } from "../styles/ViewButton.styles";
import { TableCard } from "./card/TableCard";
import { userService } from "../services/userService";
import { areaService } from "../services/areaService";
import { lightTheme, darkTheme } from "../theme/theme";
import { format } from "date-fns";

export const MainTable = () => {
  const { employees, loading, error } = useContext(EmployeeContext);
  const { themeMode } = useTheme();
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [userEmails, setUserEmails] = useState({});
  const [areas, setAreas] = useState([]);

  useEffect(() => {
    const fetchAreas = async () => {
      const { data } = await areaService.getAll();
      setAreas(data || []);
    };
    fetchAreas();
  }, []);

  useEffect(() => {
    const fetchUserEmails = async () => {
      const emailsMap = {};
      for (const employee of employees) {
        if (employee.empSystemAccess) {
          try {
            const { data } = await userService.getById(employee.id);
            if (data) {
              emailsMap[employee.id] = data.usrEmail || "-";
            }
          } catch (error) {
            emailsMap[employee.id] = "-";
          }
        } else {
          emailsMap[employee.id] = "-";
        }
      }
      setUserEmails(emailsMap);
    };

    if (employees.length > 0) {
      fetchUserEmails();
    }
  }, [employees]);

  const getAreaName = (areaId) => {
    if (!areaId) return "-";
    const area = areas.find((a) => a.id === areaId);
    return area ? area.joaName : "-";
  };

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    try {
      return format(new Date(dateString), "dd/MM/yyyy");
    } catch {
      return dateString;
    }
  };

  const getStatusLabel = (status) => {
    const statusMap = {
      active: "Activo",
      inactive: "Inactivo",
      vacation: "Vacaciones",
      leave: "Licencia",
    };
    return statusMap[status] || status || "Activo";
  };

  const handleRowClick = (employee) => {
    setSelectedEmployee(employee);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedEmployee(null);
  };

  if (loading && employees.length === 0) {
    return (
      <LoadingContainer themeMode={themeMode}>
        <CircularProgress size={60} />
        <Typography variant="body1" sx={{ color: themeMode === "light" ? "#6c757d" : "#adb5bd" }}>
          Cargando empleados...
        </Typography>
      </LoadingContainer>
    );
  }

  return (
    <Container themeMode={themeMode}>
      <HeaderContainer>
        <Title variant="h4" component="h1" themeMode={themeMode}>
          Gestión de Empleados
        </Title>
        <Subtitle variant="body1" themeMode={themeMode}>
          Administra y gestiona la información de tus empleados
        </Subtitle>
      </HeaderContainer>

      {error && <StyledAlert severity="error" themeMode={themeMode}>{error}</StyledAlert>}

      <NewForm />

      {/* Desktop Table View */}
      <StyledTableContainer component={Paper} themeMode={themeMode}>
        <Table sx={{ minWidth: 1200 }} stickyHeader>
          <StyledTableHead themeMode={themeMode}>
            <TableRow sx={{ 
              backgroundColor: themeMode === "light" ? lightTheme.colors.tableHeader : darkTheme.colors.tableHeader 
            }}>
              <StyledHeaderCell themeMode={themeMode}>N° Empleado</StyledHeaderCell>
              <StyledHeaderCell themeMode={themeMode}>Nombre</StyledHeaderCell>
              <StyledHeaderCell themeMode={themeMode}>Apellido Paterno</StyledHeaderCell>
              <StyledHeaderCell themeMode={themeMode}>Apellido Materno</StyledHeaderCell>
              <StyledHeaderCell themeMode={themeMode}>Cargo</StyledHeaderCell>
              <StyledHeaderCell themeMode={themeMode}>Área</StyledHeaderCell>
              <StyledHeaderCell themeMode={themeMode}>Estado</StyledHeaderCell>
              <StyledHeaderCell themeMode={themeMode}>Fecha Contratación</StyledHeaderCell>
              <StyledHeaderCell themeMode={themeMode}>Correo</StyledHeaderCell>
              <StyledHeaderCell themeMode={themeMode}>Acceso al Sistema</StyledHeaderCell>
              <StyledHeaderCell themeMode={themeMode}></StyledHeaderCell>
            </TableRow>
          </StyledTableHead>
          <TableBody>
            {employees && employees.length > 0 ? (
              employees.map((employee) => {
                const theme = themeMode === "light" ? lightTheme : darkTheme;
                return (
                  <StyledTableRow
                    key={employee.id}
                    themeMode={themeMode}
                    onClick={() => handleRowClick(employee)}
                    sx={{ cursor: "pointer" }}
                  >
                    <TextCell themeMode={themeMode}>
                      {employee.empEmployeeNumber || "-"}
                    </TextCell>
                    <NameCell component="th" scope="row" themeMode={themeMode}>
                      {employee.empName}
                    </NameCell>
                    <TextCell themeMode={themeMode}>{employee.empFirstName}</TextCell>
                    <TextCell themeMode={themeMode}>{employee.empLastName}</TextCell>
                    <TextCell themeMode={themeMode}>
                      {employee.empPosition || "-"}
                    </TextCell>
                    <TextCell themeMode={themeMode}>
                      {getAreaName(employee.empArea)}
                    </TextCell>
                    <TextCell themeMode={themeMode}>
                      <Chip
                        label={getStatusLabel(employee.empStatus)}
                        size="small"
                        sx={{
                          fontWeight: 500,
                          borderRadius: 1,
                          fontSize: "0.75rem",
                          backgroundColor:
                            employee.empStatus === "active"
                              ? theme.colors.chip.success.bg
                              : employee.empStatus === "inactive"
                              ? theme.colors.chip.error.bg
                              : theme.colors.hover,
                          color:
                            employee.empStatus === "active"
                              ? theme.colors.chip.success.text
                              : employee.empStatus === "inactive"
                              ? theme.colors.chip.error.text
                              : theme.colors.text.secondary,
                          border:
                            employee.empStatus === "active"
                              ? `1px solid ${theme.colors.chip.success.border}`
                              : employee.empStatus === "inactive"
                              ? `1px solid ${theme.colors.chip.error.border}`
                              : `1px solid ${theme.colors.border}`,
                        }}
                      />
                    </TextCell>
                    <TextCell themeMode={themeMode}>
                      {formatDate(employee.empHireDate)}
                    </TextCell>
                    <TextCell themeMode={themeMode}>
                      {userEmails[employee.id] || "-"}
                    </TextCell>
                    <TextCell themeMode={themeMode}>
                      <Chip
                        label={employee.empSystemAccess ? "Sí" : "No"}
                        size="small"
                        sx={{
                          fontWeight: 500,
                          borderRadius: 1,
                          fontSize: "0.75rem",
                          backgroundColor: employee.empSystemAccess
                            ? theme.colors.chip.success.bg
                            : theme.colors.chip.error.bg,
                          color: employee.empSystemAccess
                            ? theme.colors.chip.success.text
                            : theme.colors.chip.error.text,
                          border: employee.empSystemAccess
                            ? `1px solid ${theme.colors.chip.success.border}`
                            : `1px solid ${theme.colors.chip.error.border}`,
                        }}
                      />
                    </TextCell>
                    <ActionsCell align="center" themeMode={themeMode} onClick={(e) => e.stopPropagation()}>
                      <EditButton employee={employee} />
                      <DeleteButton employee={employee} />
                    </ActionsCell>
                  </StyledTableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell
                  colSpan={11}
                  align="center"
                  sx={{ padding: 6 }}
                >
                  <EmptyStateContainer>
                    <Typography variant="h6" sx={{ color: themeMode === "light" ? "#6c757d" : "#adb5bd" }}>
                      No hay empleados registrados
                    </Typography>
                    <Typography variant="body2" sx={{ color: themeMode === "light" ? "#adb5bd" : "#6c757d" }}>
                      Comienza agregando tu primer empleado
                    </Typography>
                  </EmptyStateContainer>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </StyledTableContainer>

      {/* Mobile Cards View */}
      <CardsContainer themeMode={themeMode}>
        {employees && employees.length > 0 ? (
          employees.map((employee) => (
            <EmployeeCard
              key={employee.id}
              employee={employee}
              userEmail={userEmails[employee.id]}
              onClick={() => handleRowClick(employee)}
            />
          ))
        ) : (
          <EmptyStateContainer>
            <Typography variant="h6" sx={{ color: themeMode === "light" ? "#6c757d" : "#adb5bd", textAlign: "center", marginTop: 4 }}>
              No hay empleados registrados
            </Typography>
            <Typography variant="body2" sx={{ color: themeMode === "light" ? "#adb5bd" : "#6c757d", textAlign: "center", marginTop: 1 }}>
              Comienza agregando tu primer empleado
            </Typography>
          </EmptyStateContainer>
        )}
      </CardsContainer>

      {selectedEmployee && (
        <StyledModal open={modalOpen} onClose={handleCloseModal}>
          <ModalContent>
            <TableCard employee={selectedEmployee} />
          </ModalContent>
        </StyledModal>
      )}
    </Container>
  );
};
