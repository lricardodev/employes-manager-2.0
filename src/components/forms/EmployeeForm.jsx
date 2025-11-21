import React, { useContext, useEffect, useState } from "react";
import {
  Button,
  Switch,
  Box,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Grid,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useEmployeeForm } from "../../hooks/useEmployeeForm";
import { useTheme } from "../../context/ThemeContext";
import { EmployeeContext } from "../../context/EmployeeContext";
import { areaService } from "../../services/areaService";
import {
  StyledForm,
  FormTitle,
  InputGroup,
  StyledInput,
  StyledSelect,
  StyledTextArea,
  SwitchContainer,
  SwitchLabel,
  SwitchText,
  ButtonGroup,
  SectionTitle,
} from "../../styles/EmployeeForm.styles";
import { lightTheme, darkTheme } from "../../theme/theme";

export const EmployeeForm = ({
  initialEmployee = null,
  onSubmit,
  onCancel,
  submitLabel = "Guardar",
  title = "Empleado",
}) => {
  const {
    employee,
    user,
    systemAccess,
    handleEmployeeChange,
    handleUserChange,
    handleSystemAccessToggle,
  } = useEmployeeForm(initialEmployee);
  const { themeMode } = useTheme();
  const theme = themeMode === "light" ? lightTheme : darkTheme;
  const [areas, setAreas] = useState([]);
  const { employees } = useContext(EmployeeContext);

  useEffect(() => {
    const fetchAreas = async () => {
      const { data } = await areaService.getAll();
      setAreas(data || []);
    };
    fetchAreas();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSubmit({ employee, user });
  };

  const handleSelectChange = (e) => {
    handleEmployeeChange(e);
  };

  const selectStyles = {
    color: theme.colors.text.primary,
    backgroundColor: theme.colors.surface,
    "& .MuiOutlinedInput-notchedOutline": {
      borderColor: theme.colors.border,
    },
    "&:hover .MuiOutlinedInput-notchedOutline": {
      borderColor: theme.colors.borderLight,
    },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
      borderColor: themeMode === "light" ? "#0d6efd" : "#4dabf7",
    },
    "& .MuiSvgIcon-root": {
      color: theme.colors.text.primary,
    },
  };

  const inputLabelStyles = {
    color: theme.colors.text.secondary,
    "&.Mui-focused": {
      color: themeMode === "light" ? "#0d6efd" : "#4dabf7",
    },
  };

  const menuProps = {
    PaperProps: {
      sx: {
        backgroundColor: theme.colors.surface,
        color: theme.colors.text.primary,
        "& .MuiMenuItem-root": {
          color: theme.colors.text.primary,
          "&:hover": {
            backgroundColor: theme.colors.hover,
          },
          "&.Mui-selected": {
            backgroundColor: themeMode === "light" ? "#e7f1ff" : "#1c3d5a",
            color: themeMode === "light" ? "#0d6efd" : "#4dabf7",
            "&:hover": {
              backgroundColor: themeMode === "light" ? "#d0e2ff" : "#2a4d6a",
            },
          },
        },
      },
    },
  };

  return (
    <StyledForm onSubmit={handleSubmit} themeMode={themeMode}>
      <FormTitle themeMode={themeMode}>{title}</FormTitle>
      
      {/* Información Básica */}
      <Accordion
        defaultExpanded
        sx={{
          mb: 2,
          backgroundColor: theme.colors.surface,
          border: `1px solid ${theme.colors.border}`,
          borderRadius: "4px",
          boxShadow: theme.colors.shadow.small,
          "&:before": {
            display: "none",
          },
          "&.Mui-expanded": {
            margin: "0 0 16px 0",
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
          <SectionTitle themeMode={themeMode}>Información Básica</SectionTitle>
        </AccordionSummary>
        <AccordionDetails
          sx={{
            backgroundColor: theme.colors.surface,
            padding: "16px",
          }}
        >
          <Grid container spacing={2}>
            <Grid item xs={12} md={4}>
        <StyledInput
          type="text"
          name="empName"
          value={employee.empName}
          onChange={handleEmployeeChange}
                placeholder="Nombre *"
          required
          themeMode={themeMode}
        />
            </Grid>
            <Grid item xs={12} md={4}>
        <StyledInput
          type="text"
          name="empFirstName"
          value={employee.empFirstName}
          onChange={handleEmployeeChange}
                placeholder="Apellido Paterno *"
          required
          themeMode={themeMode}
        />
            </Grid>
            <Grid item xs={12} md={4}>
        <StyledInput
          type="text"
          name="empLastName"
          value={employee.empLastName}
          onChange={handleEmployeeChange}
                placeholder="Apellido Materno *"
                required
                themeMode={themeMode}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <StyledInput
                type="text"
                name="empEmployeeNumber"
                value={employee.empEmployeeNumber}
                onChange={handleEmployeeChange}
                placeholder="Número de Empleado"
                themeMode={themeMode}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <StyledInput
                type="text"
                name="empIdentification"
                value={employee.empIdentification}
                onChange={handleEmployeeChange}
                placeholder="DNI / Identificación"
                themeMode={themeMode}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <StyledInput
                type="date"
                name="empBirthDate"
                value={employee.empBirthDate}
                onChange={handleEmployeeChange}
                placeholder="Fecha de Nacimiento"
                themeMode={themeMode}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <FormControl fullWidth>
                <InputLabel sx={inputLabelStyles}>Género</InputLabel>
                <Select
                  name="empGender"
                  value={employee.empGender}
                  onChange={handleSelectChange}
                  label="Género"
                  sx={selectStyles}
                  MenuProps={menuProps}
                >
                  <MenuItem value="">Seleccionar</MenuItem>
                  <MenuItem value="male">Masculino</MenuItem>
                  <MenuItem value="female">Femenino</MenuItem>
                  <MenuItem value="other">Otro</MenuItem>
                  <MenuItem value="prefer-not-to-say">Prefiero no decir</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={4}>
              <FormControl fullWidth>
                <InputLabel sx={inputLabelStyles}>Estado Civil</InputLabel>
                <Select
                  name="empMaritalStatus"
                  value={employee.empMaritalStatus}
                  onChange={handleSelectChange}
                  label="Estado Civil"
                  sx={selectStyles}
                  MenuProps={menuProps}
                >
                  <MenuItem value="">Seleccionar</MenuItem>
                  <MenuItem value="single">Soltero/a</MenuItem>
                  <MenuItem value="married">Casado/a</MenuItem>
                  <MenuItem value="divorced">Divorciado/a</MenuItem>
                  <MenuItem value="widowed">Viudo/a</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </AccordionDetails>
      </Accordion>

      {/* Información de Contacto */}
      <Accordion
        sx={{
          mb: 2,
          backgroundColor: theme.colors.surface,
          border: `1px solid ${theme.colors.border}`,
          borderRadius: "4px",
          boxShadow: theme.colors.shadow.small,
          "&:before": {
            display: "none",
          },
          "&.Mui-expanded": {
            margin: "0 0 16px 0",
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
          <SectionTitle themeMode={themeMode}>Información de Contacto</SectionTitle>
        </AccordionSummary>
        <AccordionDetails
          sx={{
            backgroundColor: theme.colors.surface,
            padding: "16px",
          }}
        >
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <StyledInput
                type="email"
                name="empEmail"
                value={employee.empEmail}
                onChange={handleEmployeeChange}
                placeholder="Email Personal"
                themeMode={themeMode}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <StyledInput
                type="tel"
                name="empPhone"
                value={employee.empPhone}
                onChange={handleEmployeeChange}
                placeholder="Teléfono Fijo"
                themeMode={themeMode}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <StyledInput
                type="tel"
                name="empMobile"
                value={employee.empMobile}
                onChange={handleEmployeeChange}
                placeholder="Teléfono Móvil *"
                required
                themeMode={themeMode}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <StyledInput
                type="text"
                name="empEmergencyContact"
                value={employee.empEmergencyContact}
                onChange={handleEmployeeChange}
                placeholder="Contacto de Emergencia"
                themeMode={themeMode}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <StyledInput
                type="tel"
                name="empEmergencyPhone"
                value={employee.empEmergencyPhone}
                onChange={handleEmployeeChange}
                placeholder="Teléfono de Emergencia"
                themeMode={themeMode}
              />
            </Grid>
          </Grid>
        </AccordionDetails>
      </Accordion>

      {/* Dirección */}
      <Accordion
        sx={{
          mb: 2,
          backgroundColor: theme.colors.surface,
          border: `1px solid ${theme.colors.border}`,
          borderRadius: "4px",
          boxShadow: theme.colors.shadow.small,
          "&:before": {
            display: "none",
          },
          "&.Mui-expanded": {
            margin: "0 0 16px 0",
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
          <SectionTitle themeMode={themeMode}>Dirección</SectionTitle>
        </AccordionSummary>
        <AccordionDetails
          sx={{
            backgroundColor: theme.colors.surface,
            padding: "16px",
          }}
        >
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <StyledTextArea
                name="empAddress"
                value={employee.empAddress}
                onChange={handleEmployeeChange}
                placeholder="Dirección"
                rows={2}
                themeMode={themeMode}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <StyledInput
                type="text"
                name="empCity"
                value={employee.empCity}
                onChange={handleEmployeeChange}
                placeholder="Ciudad"
                themeMode={themeMode}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <StyledInput
                type="text"
                name="empState"
                value={employee.empState}
                onChange={handleEmployeeChange}
                placeholder="Estado / Provincia"
                themeMode={themeMode}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <StyledInput
                type="text"
                name="empZipCode"
                value={employee.empZipCode}
                onChange={handleEmployeeChange}
                placeholder="Código Postal"
                themeMode={themeMode}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <StyledInput
                type="text"
                name="empCountry"
                value={employee.empCountry}
                onChange={handleEmployeeChange}
                placeholder="País"
                themeMode={themeMode}
              />
            </Grid>
          </Grid>
        </AccordionDetails>
      </Accordion>

      {/* Información Laboral */}
      <Accordion
        defaultExpanded
        sx={{
          mb: 2,
          backgroundColor: theme.colors.surface,
          border: `1px solid ${theme.colors.border}`,
          borderRadius: "4px",
          boxShadow: theme.colors.shadow.small,
          "&:before": {
            display: "none",
          },
          "&.Mui-expanded": {
            margin: "0 0 16px 0",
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
          <SectionTitle themeMode={themeMode}>Información Laboral</SectionTitle>
        </AccordionSummary>
        <AccordionDetails
          sx={{
            backgroundColor: theme.colors.surface,
            padding: "16px",
          }}
        >
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <StyledInput
                type="date"
                name="empHireDate"
                value={employee.empHireDate}
                onChange={handleEmployeeChange}
                placeholder="Fecha de Contratación *"
          required
          themeMode={themeMode}
        />
            </Grid>
            <Grid item xs={12} md={6}>
              <StyledInput
                type="date"
                name="empEndDate"
                value={employee.empEndDate}
                onChange={handleEmployeeChange}
                placeholder="Fecha de Finalización"
                themeMode={themeMode}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <FormControl fullWidth>
                <InputLabel sx={inputLabelStyles}>Estado *</InputLabel>
                <Select
                  name="empStatus"
                  value={employee.empStatus}
                  onChange={handleSelectChange}
                  label="Estado *"
                  required
                  sx={selectStyles}
                  MenuProps={menuProps}
                >
                  <MenuItem value="active">Activo</MenuItem>
                  <MenuItem value="inactive">Inactivo</MenuItem>
                  <MenuItem value="vacation">Vacaciones</MenuItem>
                  <MenuItem value="leave">Licencia</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={4}>
              <FormControl fullWidth>
                <InputLabel sx={inputLabelStyles}>Tipo de Contrato</InputLabel>
                <Select
                  name="empContractType"
                  value={employee.empContractType}
                  onChange={handleSelectChange}
                  label="Tipo de Contrato"
                  sx={selectStyles}
                  MenuProps={menuProps}
                >
                  <MenuItem value="">Seleccionar</MenuItem>
                  <MenuItem value="indefinite">Indefinido</MenuItem>
                  <MenuItem value="temporary">Temporal</MenuItem>
                  <MenuItem value="project">Por Proyecto</MenuItem>
                  <MenuItem value="freelance">Freelance</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={4}>
              <FormControl fullWidth>
                <InputLabel sx={inputLabelStyles}>Jornada Laboral</InputLabel>
                <Select
                  name="empWorkSchedule"
                  value={employee.empWorkSchedule}
                  onChange={handleSelectChange}
                  label="Jornada Laboral"
                  sx={selectStyles}
                  MenuProps={menuProps}
                >
                  <MenuItem value="full-time">Tiempo Completo</MenuItem>
                  <MenuItem value="part-time">Media Jornada</MenuItem>
                  <MenuItem value="hourly">Por Horas</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={4}>
              <FormControl fullWidth>
                <InputLabel sx={inputLabelStyles}>Ubicación de Trabajo</InputLabel>
                <Select
                  name="empWorkLocation"
                  value={employee.empWorkLocation}
                  onChange={handleSelectChange}
                  label="Ubicación de Trabajo"
                  sx={selectStyles}
                  MenuProps={menuProps}
                >
                  <MenuItem value="office">Oficina</MenuItem>
                  <MenuItem value="remote">Remoto</MenuItem>
                  <MenuItem value="hybrid">Híbrido</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={4}>
              <StyledInput
                type="text"
                name="empPosition"
                value={employee.empPosition}
                onChange={handleEmployeeChange}
                placeholder="Cargo / Puesto"
                themeMode={themeMode}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <FormControl fullWidth>
                <InputLabel sx={inputLabelStyles}>Área</InputLabel>
                <Select
                  name="empArea"
                  value={employee.empArea}
                  onChange={handleSelectChange}
                  label="Área"
                  sx={selectStyles}
                  MenuProps={menuProps}
                >
                  <MenuItem value="">Seleccionar</MenuItem>
                  {areas.map((area) => (
                    <MenuItem key={area.id} value={area.id}>
                      {area.joaName}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={4}>
              <FormControl fullWidth>
                <InputLabel sx={inputLabelStyles}>Jefe Directo</InputLabel>
                <Select
                  name="empManager"
                  value={employee.empManager}
                  onChange={handleSelectChange}
                  label="Jefe Directo"
                  sx={selectStyles}
                  MenuProps={menuProps}
                >
                  <MenuItem value="">Seleccionar</MenuItem>
                  {employees
                    .filter((emp) => emp.id !== employee.id)
                    .map((emp) => (
                      <MenuItem key={emp.id} value={emp.id}>
                        {`${emp.empName} ${emp.empFirstName} ${emp.empLastName}`}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={4}>
              <FormControl fullWidth>
                <InputLabel sx={inputLabelStyles}>Nivel Jerárquico</InputLabel>
                <Select
                  name="empLevel"
                  value={employee.empLevel}
                  onChange={handleSelectChange}
                  label="Nivel Jerárquico"
                  sx={selectStyles}
                  MenuProps={menuProps}
                >
                  <MenuItem value="">Seleccionar</MenuItem>
                  <MenuItem value="executive">Ejecutivo</MenuItem>
                  <MenuItem value="manager">Gerente</MenuItem>
                  <MenuItem value="supervisor">Supervisor</MenuItem>
                  <MenuItem value="coordinator">Coordinador</MenuItem>
                  <MenuItem value="analyst">Analista</MenuItem>
                  <MenuItem value="assistant">Asistente</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <StyledInput
                type="number"
                name="empSalary"
                value={employee.empSalary}
                onChange={handleEmployeeChange}
                placeholder="Salario"
                themeMode={themeMode}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel sx={inputLabelStyles}>Moneda</InputLabel>
                <Select
                  name="empCurrency"
                  value={employee.empCurrency}
                  onChange={handleSelectChange}
                  label="Moneda"
                  sx={selectStyles}
                  MenuProps={menuProps}
                >
                  <MenuItem value="USD">USD ($)</MenuItem>
                  <MenuItem value="EUR">EUR (€)</MenuItem>
                  <MenuItem value="MXN">MXN ($)</MenuItem>
                  <MenuItem value="PEN">PEN (S/)</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </AccordionDetails>
      </Accordion>

      {/* Acceso al Sistema */}
      <Accordion
        sx={{
          mb: 2,
          backgroundColor: theme.colors.surface,
          border: `1px solid ${theme.colors.border}`,
          borderRadius: "4px",
          boxShadow: theme.colors.shadow.small,
          "&:before": {
            display: "none",
          },
          "&.Mui-expanded": {
            margin: "0 0 16px 0",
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
          <SectionTitle themeMode={themeMode}>Acceso al Sistema</SectionTitle>
        </AccordionSummary>
        <AccordionDetails
          sx={{
            backgroundColor: theme.colors.surface,
            padding: "16px",
          }}
        >
      <SwitchContainer>
        <SwitchLabel htmlFor="Switch" themeMode={themeMode}>
          ¿Acceso al Sistema?
        </SwitchLabel>
        <SwitchText themeMode={themeMode}>NO</SwitchText>
        <Switch
          id="Switch"
          checked={systemAccess}
          onChange={handleSystemAccessToggle}
          inputProps={{ "aria-label": "controlled" }}
          color="primary"
        />
        <SwitchText themeMode={themeMode}>SI</SwitchText>
      </SwitchContainer>

      {systemAccess && (
            <Grid container spacing={2} sx={{ mt: 2 }}>
              <Grid item xs={12} md={4}>
          <StyledInput
            type="text"
            name="usrName"
            value={user.usrName}
            onChange={handleUserChange}
                  placeholder="Nombre de Usuario *"
            required
            themeMode={themeMode}
          />
              </Grid>
              <Grid item xs={12} md={4}>
          <StyledInput
            type="email"
            autoComplete="email"
            name="usrEmail"
            value={user.usrEmail}
            onChange={handleUserChange}
                  placeholder="Email del Sistema *"
            required
            themeMode={themeMode}
          />
              </Grid>
              <Grid item xs={12} md={4}>
          <StyledInput
            type="password"
            autoComplete="current-password"
            name="usrPassword"
            value={user.usrPassword}
            onChange={handleUserChange}
                  placeholder="Contraseña *"
            required={!initialEmployee}
            themeMode={themeMode}
          />
              </Grid>
            </Grid>
      )}
        </AccordionDetails>
      </Accordion>

      <ButtonGroup themeMode={themeMode}>
        <Button
          onClick={onCancel}
          variant="outlined"
          sx={{
            borderColor: theme.colors.border,
            color: theme.colors.text.secondary,
            textTransform: "none",
            "&:hover": {
              borderColor: theme.colors.border,
              backgroundColor: theme.colors.hover,
            },
          }}
        >
          Cancelar
        </Button>
        <Button
          variant="contained"
          type="submit"
          sx={{
            backgroundColor: themeMode === "light" ? "#0d6efd" : "#4dabf7",
            textTransform: "none",
            "&:hover": {
              backgroundColor: themeMode === "light" ? "#0a58ca" : "#6bb6ff",
            },
          }}
        >
          {submitLabel}
        </Button>
      </ButtonGroup>
    </StyledForm>
  );
};

