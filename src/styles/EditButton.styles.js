import styled from "@emotion/styled";
import { IconButton, Modal } from "@mui/material";
import { lightTheme, darkTheme } from "../theme/theme";

const getTheme = (themeMode) => (themeMode === "light" ? lightTheme : darkTheme);

export const StyledIconButton = styled(IconButton, {
  shouldForwardProp: (prop) => prop !== "themeMode",
})`
  color: ${(props) => {
    if (!props.themeMode) return "#0d6efd";
    const theme = getTheme(props.themeMode);
    return props.themeMode === "light" ? theme.colors.button.edit : "#4dabf7";
  }} !important;
  background-color: ${(props) => getTheme(props.themeMode || "light").colors.surface} !important;
  border: 1px solid ${(props) => {
    if (!props.themeMode) return "#dee2e6";
    const theme = getTheme(props.themeMode);
    return props.themeMode === "light" ? theme.colors.border : "#3d4449";
  }} !important;
  padding: 8px !important;
  transition: all 0.2s ease !important;
  box-shadow: ${(props) => 
    (props.themeMode || "light") === "light" 
      ? "0 1px 3px rgba(0, 0, 0, 0.1)" 
      : "0 1px 3px rgba(0, 0, 0, 0.3)"} !important;

  &:hover {
    background-color: ${(props) => {
      if (!props.themeMode) return "#e7f1ff";
      const theme = getTheme(props.themeMode);
      return props.themeMode === "light" 
        ? theme.colors.button.editHover 
        : "rgba(77, 171, 247, 0.15)";
    }} !important;
    border-color: ${(props) => {
      if (!props.themeMode) return "#0d6efd";
      const theme = getTheme(props.themeMode);
      return props.themeMode === "light" 
        ? theme.colors.button.edit 
        : "#4dabf7";
    }} !important;
    color: ${(props) => {
      if (!props.themeMode) return "#0d6efd";
      const theme = getTheme(props.themeMode);
      return props.themeMode === "light" 
        ? theme.colors.button.edit 
        : "#6bb6ff";
    }} !important;
    box-shadow: ${(props) => 
      (props.themeMode || "light") === "light" 
        ? "0 2px 6px rgba(13, 110, 253, 0.2)" 
        : "0 2px 8px rgba(77, 171, 247, 0.3)"} !important;
    transform: translateY(-1px) !important;
  }

  &:active {
    transform: translateY(0) !important;
    box-shadow: ${(props) => 
      (props.themeMode || "light") === "light" 
        ? "0 1px 2px rgba(13, 110, 253, 0.2)" 
        : "0 1px 3px rgba(77, 171, 247, 0.3)"} !important;
  }
`;

export const StyledModal = styled(Modal)`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  
  & .MuiBackdrop-root {
    transition: background-color 0.3s ease;
  }
`;

