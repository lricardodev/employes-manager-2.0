import styled from "@emotion/styled";
import { Typography } from "@mui/material";
import { lightTheme, darkTheme } from "../theme/theme";

const getTheme = (themeMode) => (themeMode === "light" ? lightTheme : darkTheme);

export const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
`;

export const FormTitle = styled.h3`
  text-align: center;
  font-weight: 600;
  font-size: 1.5rem;
  margin: 0 0 8px 0;
  color: ${(props) => getTheme(props.themeMode).colors.text.primary};
  transition: color 0.3s ease;
`;

export const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const StyledInput = styled.input`
  width: 100%;
  padding: 12px 16px;
  margin: 0;
  display: inline-block;
  border: 1px solid ${(props) => getTheme(props.themeMode).colors.border};
  border-radius: 4px;
  box-sizing: border-box;
  font-size: 0.95rem;
  outline: none;
  background-color: ${(props) => getTheme(props.themeMode).colors.surface};
  color: ${(props) => getTheme(props.themeMode).colors.text.primary};
  transition: all 0.2s ease;

  &::placeholder {
    color: ${(props) => getTheme(props.themeMode).colors.text.secondary};
    opacity: 0.7;
  }

  &:focus {
    border-color: ${(props) => 
      props.themeMode === "light" ? "#0d6efd" : "#4dabf7"};
    box-shadow: ${(props) => 
      props.themeMode === "light" 
        ? "0 0 0 3px rgba(13, 110, 253, 0.1)" 
        : "0 0 0 3px rgba(77, 171, 247, 0.15)"};
  }

  &:hover {
    border-color: ${(props) => getTheme(props.themeMode).colors.borderLight};
  }
`;

export const SwitchContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 8px 0;
`;

export const SwitchLabel = styled.label`
  font-weight: 500;
  color: ${(props) => getTheme(props.themeMode).colors.text.primary};
  margin: 0;
  transition: color 0.3s ease;
`;

export const SwitchText = styled.span`
  font-size: 0.9rem;
  color: ${(props) => getTheme(props.themeMode).colors.text.secondary};
  transition: color 0.3s ease;
`;

export const ButtonGroup = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 8px;
  padding-top: 16px;
  border-top: 1px solid ${(props) => getTheme(props.themeMode).colors.borderLight};
`;

export const StyledSelect = styled.select`
  width: 100%;
  padding: 12px 16px;
  margin: 0;
  display: inline-block;
  border: 1px solid ${(props) => getTheme(props.themeMode).colors.border};
  border-radius: 4px;
  box-sizing: border-box;
  font-size: 0.95rem;
  outline: none;
  background-color: ${(props) => getTheme(props.themeMode).colors.surface};
  color: ${(props) => getTheme(props.themeMode).colors.text.primary};
  transition: all 0.2s ease;

  &:focus {
    border-color: ${(props) => 
      props.themeMode === "light" ? "#0d6efd" : "#4dabf7"};
    box-shadow: ${(props) => 
      props.themeMode === "light" 
        ? "0 0 0 3px rgba(13, 110, 253, 0.1)" 
        : "0 0 0 3px rgba(77, 171, 247, 0.15)"};
  }

  &:hover {
    border-color: ${(props) => getTheme(props.themeMode).colors.borderLight};
  }
`;

export const StyledTextArea = styled.textarea`
  width: 100%;
  padding: 12px 16px;
  margin: 0;
  display: inline-block;
  border: 1px solid ${(props) => getTheme(props.themeMode).colors.border};
  border-radius: 4px;
  box-sizing: border-box;
  font-size: 0.95rem;
  outline: none;
  background-color: ${(props) => getTheme(props.themeMode).colors.surface};
  color: ${(props) => getTheme(props.themeMode).colors.text.primary};
  transition: all 0.2s ease;
  font-family: inherit;
  resize: vertical;

  &::placeholder {
    color: ${(props) => getTheme(props.themeMode).colors.text.secondary};
    opacity: 0.7;
  }

  &:focus {
    border-color: ${(props) => 
      props.themeMode === "light" ? "#0d6efd" : "#4dabf7"};
    box-shadow: ${(props) => 
      props.themeMode === "light" 
        ? "0 0 0 3px rgba(13, 110, 253, 0.1)" 
        : "0 0 0 3px rgba(77, 171, 247, 0.15)"};
  }

  &:hover {
    border-color: ${(props) => getTheme(props.themeMode).colors.borderLight};
  }
`;

export const SectionTitle = styled(Typography, {
  shouldForwardProp: (prop) => prop !== 'themeMode',
})`
  font-weight: 600;
  font-size: 1.1rem;
  color: ${(props) => getTheme(props.themeMode).colors.text.primary};
`;

