import React, { useContext, useEffect, useState } from "react";
import { Table, TableBody, TableCell, Paper, Typography, Grid, Box, Divider, Accordion, AccordionSummary, AccordionDetails } from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import {
  CardContainer,
  HeaderContainer,
  IconContainer,
  Title,
  StyledTableContainer,
  StyledTableRow,
  LabelCell,
  ValueCell,
  StyledChip,
  SectionTitle,
  SectionContainer,
  InfoGrid,
  HeaderActions,
} from "../../styles/TableCard.styles";
import { UserTable } from "./UserTable";
import { EmployeeContext } from "../../context/EmployeeContext";
import { useTheme } from "../../context/ThemeContext";
import { lightTheme, darkTheme } from "../../theme/theme";
import { areaService } from "../../services/areaService";
import { format } from "date-fns";
import { EditButton } from "../../button/EditButton";
import { NewButtonAreas } from "../../button/NewButtonAreas";

export const TableCard = ({ employee }) => {
  const { fetchUserById, employees } = useContext(EmployeeContext);
  const { themeMode } = useTheme();
  const theme = themeMode === "light" ? lightTheme : darkTheme;
  const [areas, setAreas] = useState([]);

  useEffect(() => {
    if (employee?.id) {
      fetchUserById(employee.id);
    }
  }, [employee?.id, fetchUserById]);

  useEffect(() => {
    const fetchAreas = async () => {
      const { data } = await areaService.getAll();
      setAreas(data || []);
    };
    fetchAreas();
  }, []);

  const getAreaName = (areaId) => {
    const area = areas.find((a) => a.id === areaId);
    return area ? area.joaName : "-";
  };

  const getManagerName = (managerId) => {
    if (!managerId) return "-";
    const manager = employees.find((e) => e.id === managerId);
    return manager
      ? `${manager.empName} ${manager.empFirstName} ${manager.empLastName}`
      : "-";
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

  const getContractTypeLabel = (type) => {
    const typeMap = {
      indefinite: "Indefinido",
      temporary: "Temporal",
      project: "Por Proyecto",
      freelance: "Freelance",
    };
    return typeMap[type] || type || "-";
  };

  const getLevelLabel = (level) => {
    const levelMap = {
      executive: "Ejecutivo",
      manager: "Gerente",
      supervisor: "Supervisor",
      coordinator: "Coordinador",
      analyst: "Analista",
      assistant: "Asistente",
    };
    return levelMap[level] || level || "-";
  };

  const getGenderLabel = (gender) => {
    const genderMap = {
      male: "Masculino",
      female: "Femenino",
      other: "Otro",
      "prefer-not-to-say": "Prefiero no decir",
    };
    return genderMap[gender] || gender || "-";
  };

  const getMaritalStatusLabel = (status) => {
    const statusMap = {
      single: "Soltero/a",
      married: "Casado/a",
      divorced: "Divorciado/a",
      widowed: "Viudo/a",
    };
    return statusMap[status] || status || "-";
  };

  const getWorkScheduleLabel = (schedule) => {
    const scheduleMap = {
      "full-time": "Tiempo Completo",
      "part-time": "Media Jornada",
      hourly: "Por Horas",
    };
    return scheduleMap[schedule] || schedule || "-";
  };

  const getWorkLocationLabel = (location) => {
    const locationMap = {
      office: "Oficina",
      remote: "Remoto",
      hybrid: "Híbrido",
    };
    return locationMap[location] || location || "-";
  };

  return (
    <CardContainer themeMode={themeMode}>
      <HeaderContainer themeMode={themeMode}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, flex: 1 }}>
        <IconContainer themeMode={themeMode}>
          <PersonIcon sx={{ color: "white", fontSize: "1.5rem" }} />
        </IconContainer>
          <Title variant="h5" themeMode={themeMode}>
            {`${employee.empName} ${employee.empFirstName} ${employee.empLastName}`}
          </Title>
        </Box>
        <HeaderActions themeMode={themeMode}>
          {employee.empSystemAccess && (
            <>
              <NewButtonAreas areaData={areas} employee={employee} />
              <EditButton employee={employee} />
            </>
          )}
        </HeaderActions>
      </HeaderContainer>

      <InfoGrid container spacing={3}>
        {/* Información Básica */}
        <Grid item xs={12} md={6}>
          <SectionContainer themeMode={themeMode}>
            <SectionTitle themeMode={themeMode}>Información Básica</SectionTitle>
            <Divider sx={{ mb: 2, borderColor: theme.colors.borderLight }} />
            <StyledTableContainer component={Paper} themeMode={themeMode}>
              <Table size="small">
                <TableBody>
                  {employee.empEmployeeNumber && (
                    <StyledTableRow themeMode={themeMode}>
                      <LabelCell themeMode={themeMode}>Número de Empleado</LabelCell>
                      <ValueCell themeMode={themeMode}>{employee.empEmployeeNumber}</ValueCell>
                    </StyledTableRow>
                  )}
                  {employee.empIdentification && (
                    <StyledTableRow themeMode={themeMode}>
                      <LabelCell themeMode={themeMode}>Identificación</LabelCell>
                      <ValueCell themeMode={themeMode}>{employee.empIdentification}</ValueCell>
                    </StyledTableRow>
                  )}
                  {employee.empBirthDate && (
                    <StyledTableRow themeMode={themeMode}>
                      <LabelCell themeMode={themeMode}>Fecha de Nacimiento</LabelCell>
                      <ValueCell themeMode={themeMode}>{formatDate(employee.empBirthDate)}</ValueCell>
                    </StyledTableRow>
                  )}
                  {employee.empGender && (
                    <StyledTableRow themeMode={themeMode}>
                      <LabelCell themeMode={themeMode}>Género</LabelCell>
                      <ValueCell themeMode={themeMode}>{getGenderLabel(employee.empGender)}</ValueCell>
                    </StyledTableRow>
                  )}
                  {employee.empMaritalStatus && (
                    <StyledTableRow themeMode={themeMode}>
                      <LabelCell themeMode={themeMode}>Estado Civil</LabelCell>
                      <ValueCell themeMode={themeMode}>
                        {getMaritalStatusLabel(employee.empMaritalStatus)}
                      </ValueCell>
                    </StyledTableRow>
                  )}
                  <StyledTableRow themeMode={themeMode}>
                    <LabelCell themeMode={themeMode}>Acceso al Sistema</LabelCell>
                    <TableCell>
                      <StyledChip
                        label={employee.empSystemAccess ? "Sí" : "No"}
                        sx={{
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
                    </TableCell>
                  </StyledTableRow>
                </TableBody>
              </Table>
            </StyledTableContainer>
          </SectionContainer>
        </Grid>

        {/* Información Laboral */}
        <Grid item xs={12} md={6}>
          <SectionContainer themeMode={themeMode}>
            <SectionTitle themeMode={themeMode}>Información Laboral</SectionTitle>
            <Divider sx={{ mb: 2, borderColor: theme.colors.borderLight }} />
            <StyledTableContainer component={Paper} themeMode={themeMode}>
              <Table size="small">
                <TableBody>
                  {employee.empHireDate && (
                    <StyledTableRow themeMode={themeMode}>
                      <LabelCell themeMode={themeMode}>Fecha de Contratación</LabelCell>
                      <ValueCell themeMode={themeMode}>{formatDate(employee.empHireDate)}</ValueCell>
                    </StyledTableRow>
                  )}
                  {employee.empEndDate && (
                    <StyledTableRow themeMode={themeMode}>
                      <LabelCell themeMode={themeMode}>Fecha de Finalización</LabelCell>
                      <ValueCell themeMode={themeMode}>{formatDate(employee.empEndDate)}</ValueCell>
                    </StyledTableRow>
                  )}
                  {employee.empPosition && (
                    <StyledTableRow themeMode={themeMode}>
                      <LabelCell themeMode={themeMode}>Cargo/Puesto</LabelCell>
                      <ValueCell themeMode={themeMode}>{employee.empPosition}</ValueCell>
                    </StyledTableRow>
                  )}
                  {employee.empArea && (
                    <StyledTableRow themeMode={themeMode}>
                      <LabelCell themeMode={themeMode}>Área</LabelCell>
                      <ValueCell themeMode={themeMode}>{getAreaName(employee.empArea)}</ValueCell>
                    </StyledTableRow>
                  )}
                  {employee.empManager && (
                    <StyledTableRow themeMode={themeMode}>
                      <LabelCell themeMode={themeMode}>Jefe Directo</LabelCell>
                      <ValueCell themeMode={themeMode}>{getManagerName(employee.empManager)}</ValueCell>
                    </StyledTableRow>
                  )}
                  {employee.empLevel && (
                    <StyledTableRow themeMode={themeMode}>
                      <LabelCell themeMode={themeMode}>Nivel Jerárquico</LabelCell>
                      <ValueCell themeMode={themeMode}>{getLevelLabel(employee.empLevel)}</ValueCell>
                    </StyledTableRow>
                  )}
                  {employee.empStatus && (
                    <StyledTableRow themeMode={themeMode}>
                      <LabelCell themeMode={themeMode}>Estado</LabelCell>
                      <ValueCell themeMode={themeMode}>{getStatusLabel(employee.empStatus)}</ValueCell>
                    </StyledTableRow>
                  )}
                  {employee.empContractType && (
                    <StyledTableRow themeMode={themeMode}>
                      <LabelCell themeMode={themeMode}>Tipo de Contrato</LabelCell>
                      <ValueCell themeMode={themeMode}>
                        {getContractTypeLabel(employee.empContractType)}
                      </ValueCell>
                    </StyledTableRow>
                  )}
                  {employee.empWorkSchedule && (
                    <StyledTableRow themeMode={themeMode}>
                      <LabelCell themeMode={themeMode}>Jornada Laboral</LabelCell>
                      <ValueCell themeMode={themeMode}>
                        {getWorkScheduleLabel(employee.empWorkSchedule)}
                      </ValueCell>
                    </StyledTableRow>
                  )}
                  {employee.empWorkLocation && (
                    <StyledTableRow themeMode={themeMode}>
                      <LabelCell themeMode={themeMode}>Ubicación de Trabajo</LabelCell>
                      <ValueCell themeMode={themeMode}>
                        {getWorkLocationLabel(employee.empWorkLocation)}
                      </ValueCell>
                    </StyledTableRow>
                  )}
                  {employee.empSalary && (
                    <StyledTableRow themeMode={themeMode}>
                      <LabelCell themeMode={themeMode}>Salario</LabelCell>
                      <ValueCell themeMode={themeMode}>
                        {employee.empCurrency === "USD"
                          ? `$${employee.empSalary}`
                          : employee.empCurrency === "EUR"
                          ? `€${employee.empSalary}`
                          : employee.empCurrency === "MXN"
                          ? `$${employee.empSalary}`
                          : employee.empCurrency === "PEN"
                          ? `S/${employee.empSalary}`
                          : `${employee.empSalary} ${employee.empCurrency}`}
                      </ValueCell>
                    </StyledTableRow>
                  )}
                </TableBody>
              </Table>
            </StyledTableContainer>
          </SectionContainer>
        </Grid>

        {/* Información de Contacto y Dirección */}
        <Grid item xs={12}>
          <SectionContainer themeMode={themeMode}>
            <SectionTitle themeMode={themeMode}>Información de Contacto y Dirección</SectionTitle>
            <Divider sx={{ mb: 2, borderColor: theme.colors.borderLight }} />
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <StyledTableContainer component={Paper} themeMode={themeMode}>
                  <Table size="small">
                    <TableBody>
                      {employee.empEmail && (
                        <StyledTableRow themeMode={themeMode}>
                          <LabelCell themeMode={themeMode}>Email</LabelCell>
                          <ValueCell themeMode={themeMode}>{employee.empEmail}</ValueCell>
                        </StyledTableRow>
                      )}
                      {employee.empPhone && (
                        <StyledTableRow themeMode={themeMode}>
                          <LabelCell themeMode={themeMode}>Teléfono Fijo</LabelCell>
                          <ValueCell themeMode={themeMode}>{employee.empPhone}</ValueCell>
                        </StyledTableRow>
                      )}
                      {employee.empMobile && (
                        <StyledTableRow themeMode={themeMode}>
                          <LabelCell themeMode={themeMode}>Teléfono Móvil</LabelCell>
                          <ValueCell themeMode={themeMode}>{employee.empMobile}</ValueCell>
                        </StyledTableRow>
                      )}
                      {employee.empEmergencyContact && (
                        <StyledTableRow themeMode={themeMode}>
                          <LabelCell themeMode={themeMode}>Contacto de Emergencia</LabelCell>
                          <ValueCell themeMode={themeMode}>
                            {employee.empEmergencyContact}
                            {employee.empEmergencyPhone && ` - ${employee.empEmergencyPhone}`}
                          </ValueCell>
                        </StyledTableRow>
                      )}
                    </TableBody>
                  </Table>
                </StyledTableContainer>
              </Grid>
              <Grid item xs={12} md={6}>
                {(employee.empAddress || employee.empCity || employee.empState || employee.empZipCode || employee.empCountry) && (
                  <StyledTableContainer component={Paper} themeMode={themeMode}>
                    <Table size="small">
                      <TableBody>
                        {employee.empAddress && (
                          <StyledTableRow themeMode={themeMode}>
                            <LabelCell themeMode={themeMode}>Dirección</LabelCell>
                            <ValueCell themeMode={themeMode}>{employee.empAddress}</ValueCell>
                          </StyledTableRow>
                        )}
                        {employee.empCity && (
                          <StyledTableRow themeMode={themeMode}>
                            <LabelCell themeMode={themeMode}>Ciudad</LabelCell>
                            <ValueCell themeMode={themeMode}>{employee.empCity}</ValueCell>
                          </StyledTableRow>
                        )}
                        {employee.empState && (
                          <StyledTableRow themeMode={themeMode}>
                            <LabelCell themeMode={themeMode}>Estado/Provincia</LabelCell>
                            <ValueCell themeMode={themeMode}>{employee.empState}</ValueCell>
                          </StyledTableRow>
                        )}
                        {employee.empZipCode && (
                          <StyledTableRow themeMode={themeMode}>
                            <LabelCell themeMode={themeMode}>Código Postal</LabelCell>
                            <ValueCell themeMode={themeMode}>{employee.empZipCode}</ValueCell>
                          </StyledTableRow>
                        )}
                        {employee.empCountry && (
                          <StyledTableRow themeMode={themeMode}>
                            <LabelCell themeMode={themeMode}>País</LabelCell>
                            <ValueCell themeMode={themeMode}>{employee.empCountry}</ValueCell>
                          </StyledTableRow>
                        )}
                      </TableBody>
                    </Table>
                  </StyledTableContainer>
                )}
              </Grid>
            </Grid>
          </SectionContainer>
        </Grid>

        {/* Información de Usuario con Acordeón */}
        {employee.empSystemAccess && (
          <Grid item xs={12}>
            <Accordion
              sx={{
                mt: 2,
                backgroundColor: theme.colors.surface,
                border: `1px solid ${theme.colors.border}`,
                borderRadius: "4px",
                boxShadow: theme.colors.shadow.small,
                "&:before": {
                  display: "none",
                },
                "&.Mui-expanded": {
                  margin: "16px 0 0 0",
                },
              }}
            >
              <AccordionSummary
                expandIcon={
                  <ExpandMoreIcon
                    sx={{
                      color: theme.colors.text.primary,
                    }}
                  />
                }
                sx={{
                  backgroundColor: theme.colors.surface,
                  borderRadius: "4px",
                  "&:hover": {
                    backgroundColor: theme.colors.hover,
                  },
                  "&.Mui-expanded": {
                    borderBottom: `1px solid ${theme.colors.borderLight}`,
                    minHeight: "48px",
                  },
                  "& .MuiAccordionSummary-content": {
                    margin: "12px 0",
                    "&.Mui-expanded": {
                      margin: "12px 0",
                    },
                  },
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 600,
                    color: theme.colors.text.primary,
                  }}
                >
                  Usuario
                </Typography>
              </AccordionSummary>
              <AccordionDetails
                sx={{
                  backgroundColor: theme.colors.surface,
                  padding: "16px",
                }}
              >
                <UserTable employee={employee} />
              </AccordionDetails>
            </Accordion>
          </Grid>
        )}
      </InfoGrid>
    </CardContainer>
  );
};
