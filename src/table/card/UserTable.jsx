import React, { useContext, useState, useEffect } from "react";
import {
  Table,
  TableBody,
  Paper,
  Box,
} from "@mui/material";
import { EmployeeContext } from "../../context/EmployeeContext";
import { areaService } from "../../services/areaService";
import { useTheme } from "../../context/ThemeContext";
import { lightTheme, darkTheme } from "../../theme/theme";
import {
  StyledTableRow,
  UserTitle,
  LabelCell,
  ValueCell,
  SectionContainer,
  StyledTableContainer,
} from "../../styles/UserTable.styles";

export const UserTable = ({ employee }) => {
  const { userGet } = useContext(EmployeeContext);
  const { themeMode } = useTheme();
  const [areaData, setAreaData] = useState([]);

  useEffect(() => {
    const fetchAreas = async () => {
      const { data } = await areaService.getAll();
      setAreaData(data);
    };
    fetchAreas();
  }, []);

  const getAreaDetails = (areasId) => {
    if (!Array.isArray(areasId)) return [];
    return areasId
      .map((id) => areaData.find((area) => area.id === id))
      .filter(Boolean);
  };

  const { themeMode: themeContext } = useTheme();
  const theme = themeContext === "light" ? lightTheme : darkTheme;

  if (!userGet) {
    return null;
  }

  return (
    <Box>
      <StyledTableContainer component={Paper} themeMode={themeMode}>
        <Table size="small">
          <TableBody>
            <StyledTableRow themeMode={themeMode}>
              <LabelCell themeMode={themeMode}>Nombre de Usuario</LabelCell>
              <ValueCell themeMode={themeMode}>{userGet.usrName || "-"}</ValueCell>
            </StyledTableRow>
            <StyledTableRow themeMode={themeMode}>
              <LabelCell themeMode={themeMode}>Correo del Sistema</LabelCell>
              <ValueCell themeMode={themeMode}>{userGet.usrEmail || "-"}</ValueCell>
            </StyledTableRow>
            <StyledTableRow themeMode={themeMode}>
              <LabelCell themeMode={themeMode}>Áreas Asignadas</LabelCell>
              <ValueCell themeMode={themeMode}>
                {getAreaDetails(userGet.usrAreas || [])
                  .map((area) => area.joaName)
                  .join(", ") || "-"}
              </ValueCell>
            </StyledTableRow>
          </TableBody>
        </Table>
      </StyledTableContainer>
    </Box>
  );
};
