import styled from "@emotion/styled";
import { IconButton, Dialog, DialogTitle, DialogContent, DialogActions, Button } from "@mui/material";
import { lightTheme, darkTheme } from "../theme/theme";

const getTheme = (themeMode) => (themeMode === "light" ? lightTheme : darkTheme);

export const StyledIconButton = styled(IconButton)`
  color: ${(props) => getTheme(props.themeMode).colors.button.delete};
  background-color: ${(props) => getTheme(props.themeMode).colors.surface};
  border: 1px solid ${(props) => getTheme(props.themeMode).colors.border};
  padding: 8px;
  transition: all 0.15s ease;

  &:hover {
    background-color: ${(props) => getTheme(props.themeMode).colors.button.deleteHover};
    border-color: ${(props) => getTheme(props.themeMode).colors.button.delete};
  }
`;

export const StyledDialog = styled(Dialog)`
  & .MuiPaper-root {
    border-radius: 8px;
    box-shadow: ${(props) => getTheme(props.themeMode).colors.shadow.medium};
    min-width: 90%;
    background-color: ${(props) => getTheme(props.themeMode).colors.surface};
    border: 1px solid ${(props) => getTheme(props.themeMode).colors.border};
    transition: all 0.3s ease;

    @media (min-width: 600px) {
      min-width: 400px;
    }
  }
`;

export const StyledDialogTitle = styled(DialogTitle)`
  font-size: 1.25rem;
  font-weight: 600;
  color: ${(props) => getTheme(props.themeMode).colors.text.primary};
  padding-bottom: 8px;
  border-bottom: 1px solid ${(props) => getTheme(props.themeMode).colors.borderLight};
  transition: all 0.3s ease;
`;

export const StyledDialogContent = styled(DialogContent)`
  & .MuiDialogContentText-root {
    font-size: 0.95rem;
    color: ${(props) => getTheme(props.themeMode).colors.text.secondary};
    margin-top: 16px;
  }
`;

export const StyledDialogActions = styled(DialogActions)`
  padding: 16px;
  gap: 8px;
  justify-content: flex-end;
  border-top: 1px solid ${(props) => getTheme(props.themeMode).colors.borderLight};
`;

export const CancelButton = styled(Button)`
  border-radius: 4px;
  text-transform: none;
  padding-left: 24px;
  padding-right: 24px;
  border-color: ${(props) => getTheme(props.themeMode).colors.border};
  color: ${(props) => getTheme(props.themeMode).colors.text.secondary};

  &:hover {
    background-color: ${(props) => getTheme(props.themeMode).colors.hover};
    border-color: ${(props) => getTheme(props.themeMode).colors.border};
  }
`;

export const DeleteButtonStyled = styled(Button)`
  background-color: ${(props) => getTheme(props.themeMode).colors.button.delete};
  border-radius: 4px;
  text-transform: none;
  padding-left: 24px;
  padding-right: 24px;

  &:hover {
    background-color: ${(props) => 
      props.themeMode === "light" ? "#bb2d3b" : "#ff5252"};
  }
`;

