import styled from "@emotion/styled";
import { IconButton, Modal, Box, Paper, TableContainer, TableCell, TableRow, Button, Typography } from "@mui/material";
import { lightTheme, darkTheme } from "../theme/theme";

const getTheme = (themeMode) => (themeMode === "light" ? lightTheme : darkTheme);

export const StyledIconButton = styled(IconButton)`
  color: ${(props) => 
    props.themeMode === "light" 
      ? "#198754" 
      : "#51cf9f"};
  background-color: ${(props) => getTheme(props.themeMode).colors.surface};
  border: 1px solid ${(props) => getTheme(props.themeMode).colors.border};
  padding: 8px;
  transition: all 0.15s ease;

  &:hover {
    background-color: ${(props) => 
      props.themeMode === "light" 
        ? "#d1e7dd" 
        : "#2d4a3e"};
    border-color: ${(props) => 
      props.themeMode === "light" 
        ? "#198754" 
        : "#51cf9f"};
  }
`;

export const StyledModal = styled(Modal)`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`;

export const ModalContent = styled(Box)`
  outline: none;
  max-width: 95vw;
  max-height: 95vh;
  overflow: auto;
  width: 100%;
  
  @media (min-width: 600px) {
    max-width: 500px;
  }

  @media (min-width: 960px) {
    max-width: 550px;
  }
`;

export const StyledPaper = styled(Paper)`
  background-color: ${(props) => getTheme(props.themeMode).colors.surface};
  border-radius: 8px;
  box-shadow: ${(props) => getTheme(props.themeMode).colors.shadow.medium};
  padding: 24px;
  border: 1px solid ${(props) => getTheme(props.themeMode).colors.border};
  transition: all 0.3s ease;
`;

export const ModalTitle = styled(Typography)`
  font-weight: 600;
  color: ${(props) => getTheme(props.themeMode).colors.text.primary};
  margin-bottom: 20px;
  font-size: 1.25rem;
  transition: color 0.3s ease;
`;

export const StyledTableContainer = styled(TableContainer)`
  margin-bottom: 20px;
  border-radius: 4px;
  border: 1px solid ${(props) => getTheme(props.themeMode).colors.borderLight};
  overflow: hidden;
  background-color: ${(props) => getTheme(props.themeMode).colors.surface};
  max-height: 400px;
  overflow-y: auto;
  transition: all 0.3s ease;
`;

export const StyledTableRow = styled(TableRow)`
  transition: background-color 0.15s ease;

  &:hover {
    background-color: ${(props) => getTheme(props.themeMode).colors.hover};
  }
`;

export const StyledTableCell = styled(TableCell)`
  color: ${(props) => getTheme(props.themeMode).colors.text.primary};
  border-bottom: 1px solid ${(props) => getTheme(props.themeMode).colors.borderLight};
  padding: 12px 16px;
  transition: all 0.3s ease;
`;

export const CheckboxCell = styled(TableCell)`
  width: 60px;
  padding: 8px;
  border-bottom: 1px solid ${(props) => getTheme(props.themeMode).colors.borderLight};
`;

export const ButtonContainer = styled(Box)`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 20px;
`;

export const CancelButton = styled(Button)`
  color: ${(props) => getTheme(props.themeMode).colors.text.secondary};
  text-transform: none;
  padding: 10px 24px;
  border-radius: 4px;
  transition: all 0.15s ease;

  &:hover {
    background-color: ${(props) => getTheme(props.themeMode).colors.hover};
  }
`;

export const SaveButton = styled(Button)`
  background-color: ${(props) => getTheme(props.themeMode).colors.button.primary};
  color: white;
  text-transform: none;
  padding: 10px 24px;
  border-radius: 4px;
  box-shadow: ${(props) => getTheme(props.themeMode).colors.shadow.small};
  transition: all 0.15s ease;

  &:hover {
    background-color: ${(props) => getTheme(props.themeMode).colors.button.primaryHover};
    box-shadow: ${(props) => getTheme(props.themeMode).colors.shadow.medium};
  }
`;

