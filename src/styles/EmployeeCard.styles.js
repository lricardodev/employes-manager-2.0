import styled from "@emotion/styled";
import { Box, Chip } from "@mui/material";
import { lightTheme, darkTheme } from "../theme/theme";

const getTheme = (themeMode) => (themeMode === "light" ? lightTheme : darkTheme);

export const CardWrapper = styled(Box)`
  margin-bottom: 16px;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: ${(props) => getTheme(props.themeMode).colors.shadow.small};
  border: 1px solid ${(props) => getTheme(props.themeMode).colors.border};
  background-color: ${(props) => getTheme(props.themeMode).colors.surface};

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${(props) => getTheme(props.themeMode).colors.shadow.medium};
  }

  &:active {
    transform: translateY(0);
  }
`;

export const CardContent = styled(Box)`
  padding: 20px;
  background-color: ${(props) => getTheme(props.themeMode).colors.surface};
  transition: background-color 0.3s ease;
`;

export const CardHeader = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 2px solid ${(props) => getTheme(props.themeMode).colors.borderLight};
  gap: 12px;
  flex-wrap: wrap;
`;

export const EmployeeName = styled(Box)`
  font-size: 1.25rem;
  font-weight: 600;
  color: ${(props) => getTheme(props.themeMode).colors.text.primary};
  transition: color 0.3s ease;
  flex: 1;
  min-width: 120px;
`;

export const AccessBadge = styled(Chip)`
  align-self: flex-start;
  flex-shrink: 0;
`;

export const CardField = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 16px;

  &:last-of-type {
    margin-bottom: 0;
  }
`;

export const FieldLabel = styled(Box)`
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: ${(props) => getTheme(props.themeMode).colors.text.secondary};
  transition: color 0.3s ease;
`;

export const FieldValue = styled(Box)`
  font-size: 0.95rem;
  color: ${(props) => getTheme(props.themeMode).colors.text.primary};
  transition: color 0.3s ease;
  word-break: break-word;
`;

export const CardChip = styled(Chip)`
  align-self: flex-start;
  margin-top: 4px;
`;

export const CardActions = styled(Box)`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid ${(props) => getTheme(props.themeMode).colors.borderLight};
`;

