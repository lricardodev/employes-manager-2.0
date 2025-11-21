import React, { useState, useEffect } from "react";
import { Chip } from "@mui/material";
import { EditButton } from "../button/EditButton";
import { DeleteButton } from "../button/DeleteButton";
import { useTheme } from "../context/ThemeContext";
import { lightTheme, darkTheme } from "../theme/theme";
import { areaService } from "../services/areaService";
import { format } from "date-fns";
import {
  CardWrapper,
  CardContent,
  CardHeader,
  EmployeeName,
  AccessBadge,
  CardField,
  FieldLabel,
  FieldValue,
  CardActions,
  CardChip,
} from "../styles/EmployeeCard.styles";

export const EmployeeCard = ({ employee, userEmail, onClick }) => {
  const { themeMode } = useTheme();
  const theme = themeMode === "light" ? lightTheme : darkTheme;
  const [areas, setAreas] = useState([]);

  useEffect(() => {
    const fetchAreas = async () => {
      const { data } = await areaService.getAll();
      setAreas(data || []);
    };
    fetchAreas();
  }, []);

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

  return (
    <CardWrapper themeMode={themeMode} onClick={onClick}>
      <CardContent themeMode={themeMode}>
        <CardHeader themeMode={themeMode}>
          <EmployeeName themeMode={themeMode}>
            {employee.empName} {employee.empFirstName} {employee.empLastName}
          </EmployeeName>
          <AccessBadge
            label={employee.empSystemAccess ? "Acceso al Sistema" : "Sin Acceso"}
            sx={{
              fontWeight: 500,
              borderRadius: 1,
              fontSize: "0.7rem",
              height: "24px",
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
        </CardHeader>

        {employee.empEmployeeNumber && (
          <CardField themeMode={themeMode}>
            <FieldLabel themeMode={themeMode}>N° Empleado</FieldLabel>
            <FieldValue themeMode={themeMode}>{employee.empEmployeeNumber}</FieldValue>
          </CardField>
        )}

        {employee.empPosition && (
          <CardField themeMode={themeMode}>
            <FieldLabel themeMode={themeMode}>Cargo</FieldLabel>
            <FieldValue themeMode={themeMode}>{employee.empPosition}</FieldValue>
          </CardField>
        )}

        {employee.empArea && (
          <CardField themeMode={themeMode}>
            <FieldLabel themeMode={themeMode}>Área</FieldLabel>
            <FieldValue themeMode={themeMode}>{getAreaName(employee.empArea)}</FieldValue>
          </CardField>
        )}

        {employee.empStatus && (
          <CardField themeMode={themeMode}>
            <FieldLabel themeMode={themeMode}>Estado</FieldLabel>
            <FieldValue themeMode={themeMode}>
              <CardChip
                label={getStatusLabel(employee.empStatus)}
                size="small"
                sx={{
                  fontWeight: 500,
                  borderRadius: 1,
                  fontSize: "0.7rem",
                  height: "24px",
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
            </FieldValue>
          </CardField>
        )}

        {employee.empHireDate && (
          <CardField themeMode={themeMode}>
            <FieldLabel themeMode={themeMode}>Fecha de Contratación</FieldLabel>
            <FieldValue themeMode={themeMode}>{formatDate(employee.empHireDate)}</FieldValue>
          </CardField>
        )}

        <CardField themeMode={themeMode}>
          <FieldLabel themeMode={themeMode}>Correo</FieldLabel>
          <FieldValue themeMode={themeMode}>{userEmail || "-"}</FieldValue>
        </CardField>

        <CardActions themeMode={themeMode} onClick={(e) => e.stopPropagation()}>
          <EditButton employee={employee} />
          <DeleteButton employee={employee} />
        </CardActions>
      </CardContent>
    </CardWrapper>
  );
};
