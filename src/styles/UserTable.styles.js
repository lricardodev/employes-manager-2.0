import styled from "@emotion/styled";
import { TableContainer, TableCell, TableRow, Typography, Box, Paper } from "@mui/material";
import { lightTheme, darkTheme } from "../theme/theme";

const getTheme = (themeMode) => (themeMode === "light" ? lightTheme : darkTheme);

export const StyledUserTableContainer = styled(TableContainer)`
  margin-top: 16px;
  border-radius: 8px;
  border: 1px solid ${(props) => getTheme(props.themeMode).colors.border};
  background-color: ${(props) => getTheme(props.themeMode).colors.surface};
  box-shadow: ${(props) => getTheme(props.themeMode).colors.shadow.small};
  overflow: hidden;
  transition: all 0.3s ease;
  width: 100%;
`;

export const StyledTableRow = styled(TableRow)`
  transition: background-color 0.15s ease;
  height: auto;
  min-height: 40px;
`;

export const ButtonCell = styled(TableCell)`
  padding: 8px 12px !important;
  border-bottom: none !important;
  display: flex;
  align-items: center;
  gap: 8px;
  
  &:first-of-type {
    justify-content: flex-start;
  }
  
  &:last-of-type {
    justify-content: flex-end;
  }
`;

export const HeaderCell = styled(TableCell)`
  padding: 12px 16px !important;
  border-bottom: 1px solid ${(props) => getTheme(props.themeMode).colors.borderLight} !important;
  text-align: center;
  background-color: ${(props) => getTheme(props.themeMode).colors.surface};
`;

export const UserTitle = styled(Typography, {
  shouldForwardProp: (prop) => prop !== 'themeMode',
})`
  font-weight: 600;
  font-size: 1.1rem;
  color: ${(props) => getTheme(props.themeMode).colors.text.primary};
  margin: 0;
  margin-bottom: 8px;
  transition: color 0.3s ease;
`;

export const SectionContainer = styled(Box)`
  width: 100%;
  margin-bottom: 16px;
`;

export const StyledTableContainer = styled(TableContainer)`
  margin-bottom: 16px;
  border-radius: 4px;
  box-shadow: none;
  border: 1px solid ${(props) => getTheme(props.themeMode).colors.borderLight};
  overflow: hidden;
  background-color: ${(props) => getTheme(props.themeMode).colors.surface};
  transition: all 0.3s ease;
`;

export const LabelCell = styled(TableCell)`
  font-weight: 600;
  color: ${(props) => getTheme(props.themeMode).colors.text.primary};
  border-bottom: 1px solid ${(props) => getTheme(props.themeMode).colors.borderLight};
  padding: 10px 12px !important;
  width: 35%;
  font-size: 0.875rem;
  transition: all 0.3s ease;
`;

export const ValueCell = styled(TableCell)`
  color: ${(props) => getTheme(props.themeMode).colors.text.secondary};
  border-bottom: 1px solid ${(props) => getTheme(props.themeMode).colors.borderLight};
  padding: 10px 12px !important;
  font-size: 0.875rem;
  word-break: break-word;
  transition: all 0.3s ease;
`;

export const ButtonsRow = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  width: 100%;
`;

