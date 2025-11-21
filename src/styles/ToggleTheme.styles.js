import styled from "@emotion/styled";
import { IconButton } from "@mui/material";
import { lightTheme, darkTheme } from "../theme/theme";

const getTheme = (themeMode) => (themeMode === "light" ? lightTheme : darkTheme);

export const StyledToggleButton = styled(IconButton, {
  shouldForwardProp: (prop) => prop !== 'themeMode',
})`
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1000;
  background-color: ${(props) => getTheme(props.themeMode).colors.surface};
  color: ${(props) => getTheme(props.themeMode).colors.text.primary};
  border: 1px solid ${(props) => getTheme(props.themeMode).colors.border};
  box-shadow: ${(props) => getTheme(props.themeMode).colors.shadow.medium};
  transition: all 0.3s ease;

  &:hover {
    background-color: ${(props) => getTheme(props.themeMode).colors.hover};
    transform: scale(1.1);
  }
`;

