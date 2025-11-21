import styled from "@emotion/styled";
import { lightTheme, darkTheme } from "../theme/theme";

const getTheme = (themeMode) => (themeMode === "light" ? lightTheme : darkTheme);

export const FormContainer = styled.div`
  background: ${(props) => getTheme(props.themeMode).colors.surface};
  border-radius: 8px;
  position: relative;
  width: 90vw;
  max-width: 600px;
  height: auto;
  max-height: 90vh;
  box-shadow: ${(props) => getTheme(props.themeMode).colors.shadow.large};
  padding: 32px;
  overflow: auto;
  outline: none;
  border: 1px solid ${(props) => getTheme(props.themeMode).colors.border};
  transition: all 0.3s ease;

  /* Custom scrollbar */
  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: ${(props) => getTheme(props.themeMode).colors.background};
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: ${(props) => 
      props.themeMode === "light" 
        ? "rgba(0, 0, 0, 0.2)" 
        : "rgba(255, 255, 255, 0.2)"};
    border-radius: 4px;

    &:hover {
      background: ${(props) => 
        props.themeMode === "light" 
          ? "rgba(0, 0, 0, 0.3)" 
          : "rgba(255, 255, 255, 0.3)"};
    }
  }

  scrollbar-width: thin;
  scrollbar-color: ${(props) => 
    props.themeMode === "light" 
      ? "rgba(0, 0, 0, 0.2)" 
      : "rgba(255, 255, 255, 0.2)"} 
    ${(props) => getTheme(props.themeMode).colors.background};
`;

