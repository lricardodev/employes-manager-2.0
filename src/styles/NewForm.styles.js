import styled from "@emotion/styled";
import { Box, Button, Modal } from "@mui/material";
import { lightTheme, darkTheme } from "../theme/theme";

const getTheme = (themeMode) => (themeMode === "light" ? lightTheme : darkTheme);

export const ButtonContainer = styled(Box)`
  display: flex;
  justify-content: flex-end;
  margin-bottom: 24px;
`;

export const StyledButton = styled(Button)`
  background-color: ${(props) => getTheme(props.themeMode).colors.button.primary};
  border-radius: 4px;
  padding-left: 24px;
  padding-right: 24px;
  padding-top: 12px;
  padding-bottom: 12px;
  font-size: 0.9rem;
  font-weight: 500;
  text-transform: none;
  box-shadow: ${(props) => getTheme(props.themeMode).colors.shadow.small};
  transition: all 0.15s ease;

  &:hover {
    background-color: ${(props) => getTheme(props.themeMode).colors.button.primaryHover};
    box-shadow: ${(props) => getTheme(props.themeMode).colors.shadow.medium};
  }

  @media (min-width: 960px) {
    font-size: 0.95rem;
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

