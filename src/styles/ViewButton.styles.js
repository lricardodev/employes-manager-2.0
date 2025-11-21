import styled from "@emotion/styled";
import { IconButton, Modal, Box } from "@mui/material";
import { lightTheme, darkTheme } from "../theme/theme";

const getTheme = (themeMode) => (themeMode === "light" ? lightTheme : darkTheme);

export const StyledIconButton = styled(IconButton)`
  color: ${(props) => getTheme(props.themeMode).colors.button.view};
  background-color: ${(props) => getTheme(props.themeMode).colors.surface};
  border: 1px solid ${(props) => getTheme(props.themeMode).colors.border};
  padding: 8px;
  transition: all 0.15s ease;

  &:hover {
    background-color: ${(props) => getTheme(props.themeMode).colors.button.viewHover};
    border-color: ${(props) => getTheme(props.themeMode).colors.border};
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
    max-width: 700px;
  }

  @media (min-width: 960px) {
    max-width: 1000px;
  }

  @media (min-width: 1280px) {
    max-width: 1200px;
  }
`;

