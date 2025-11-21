import styled from "@emotion/styled";
import { Box, Typography, TableContainer, TableRow, TableCell, Chip, Grid } from "@mui/material";
import { lightTheme, darkTheme } from "../theme/theme";

const getTheme = (themeMode) => (themeMode === "light" ? lightTheme : darkTheme);

export const CardContainer = styled(Box)`
  background-color: ${(props) => getTheme(props.themeMode).colors.surface};
  border-radius: 8px;
  box-shadow: ${(props) => getTheme(props.themeMode).colors.shadow.medium};
  padding: 24px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  border: 1px solid ${(props) => getTheme(props.themeMode).colors.border};
  transition: all 0.3s ease;

  @media (min-width: 600px) {
    padding: 28px;
  }

  @media (min-width: 960px) {
    padding: 32px;
  }
`;

export const InfoGrid = styled(Grid)`
  margin-top: 16px;
`;

export const SectionContainer = styled(Box)`
  width: 100%;
  margin-bottom: 16px;
`;

export const SectionTitle = styled(Typography, {
  shouldForwardProp: (prop) => prop !== 'themeMode',
})`
  font-weight: 600;
  font-size: 1.1rem;
  color: ${(props) => getTheme(props.themeMode).colors.text.primary};
  margin-bottom: 8px;
  transition: color 0.3s ease;
`;

export const HeaderContainer = styled(Box)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid ${(props) => getTheme(props.themeMode).colors.borderLight};
`;

export const HeaderActions = styled(Box)`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
`;

export const IconContainer = styled(Box)`
  background-color: ${(props) => getTheme(props.themeMode).colors.tableHeader};
  border-radius: 50%;
  padding: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.3s ease;
  flex-shrink: 0;
`;

export const Title = styled(Typography, {
  shouldForwardProp: (prop) => prop !== 'themeMode',
})`
  font-weight: 600;
  color: ${(props) => getTheme(props.themeMode).colors.text.primary};
  transition: color 0.3s ease;
  font-size: 1.1rem;
  
  @media (min-width: 600px) {
    font-size: 1.25rem;
  }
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

export const StyledTableRow = styled(TableRow)`
  transition: background-color 0.15s ease;
`;

export const LabelCell = styled(TableCell)`
  font-weight: 600;
  color: ${(props) => getTheme(props.themeMode).colors.text.primary};
  border-bottom: 1px solid ${(props) => getTheme(props.themeMode).colors.borderLight};
  width: 35%;
  padding: 8px 12px !important;
  font-size: 0.875rem;
  transition: all 0.3s ease;
`;

export const ValueCell = styled(TableCell)`
  color: ${(props) => getTheme(props.themeMode).colors.text.secondary};
  border-bottom: 1px solid ${(props) => getTheme(props.themeMode).colors.borderLight};
  padding: 8px 12px !important;
  font-size: 0.875rem;
  width: 50%;
  max-width: 50%;
  transition: all 0.3s ease;
`;

export const StyledChip = styled(Chip)`
  font-weight: 500;
  border-radius: 4px;
`;

