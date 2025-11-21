import styled from "@emotion/styled";
import { Box, Typography, Alert, TableContainer, TableHead, TableCell, TableRow } from "@mui/material";
import { useTheme } from "../context/ThemeContext";
import { lightTheme, darkTheme } from "../theme/theme";

const getTheme = (themeMode) => (themeMode === "light" ? lightTheme : darkTheme);

export const Container = styled(Box)`
  padding: 16px;
  margin: 0 auto;
  background-color: ${(props) => getTheme(props.themeMode).colors.background};
  min-height: 100vh;
  transition: background-color 0.3s ease;
  border-radius: 0;

  @media (min-width: 600px) {
    padding: 24px;
  }

  @media (min-width: 960px) {
    padding: 32px;
  }
`;

export const HeaderContainer = styled(Box)`
  margin-bottom: 32px;
`;

export const Title = styled(Typography)`
  font-weight: 600;
  color: ${(props) => getTheme(props.themeMode).colors.text.primary};
  margin-bottom: 8px;
  font-size: 1.75rem;
  transition: color 0.3s ease;

  @media (min-width: 960px) {
    font-size: 2.25rem;
  }
`;

export const Subtitle = styled(Typography)`
  color: ${(props) => getTheme(props.themeMode).colors.text.secondary};
  font-size: 1.1rem;
  transition: color 0.3s ease;

  @media (min-width: 960px) {
    font-size: 1.25rem;
  }
`;

export const StyledAlert = styled(Alert)`
  margin-bottom: 24px;
  border-radius: 4px;
  box-shadow: ${(props) => getTheme(props.themeMode).colors.shadow.small};
`;

export const StyledTableContainer = styled(TableContainer)`
  border-radius: 8px;
  box-shadow: ${(props) => getTheme(props.themeMode).colors.shadow.medium};
  overflow: auto;
  background-color: ${(props) => getTheme(props.themeMode).colors.surface};
  border: 1px solid ${(props) => getTheme(props.themeMode).colors.border};
  transition: all 0.3s ease;
  max-height: calc(100vh - 250px);
  position: relative;

  /* Custom scrollbar styles */
  &::-webkit-scrollbar {
    width: 10px;
    height: 10px;
  }

  &::-webkit-scrollbar-track {
    background: ${(props) => getTheme(props.themeMode).colors.background};
    border-radius: 10px;
  }

  &::-webkit-scrollbar-thumb {
    background: ${(props) => 
      props.themeMode === "light" 
        ? "rgba(0, 0, 0, 0.2)" 
        : "rgba(255, 255, 255, 0.2)"};
    border-radius: 10px;
    transition: background 0.3s ease;

    &:hover {
      background: ${(props) => 
        props.themeMode === "light" 
          ? "rgba(0, 0, 0, 0.3)" 
          : "rgba(255, 255, 255, 0.3)"};
    }
  }

  /* Firefox scrollbar */
  scrollbar-width: thin;
  scrollbar-color: ${(props) => 
    props.themeMode === "light" 
      ? "rgba(0, 0, 0, 0.2)" 
      : "rgba(255, 255, 255, 0.2)"} 
    ${(props) => getTheme(props.themeMode).colors.background};

  @media (max-width: 768px) {
    max-height: calc(100vh - 200px);
    display: none;
  }
`;

export const StyledTableHead = styled(TableHead)`
  background-color: ${(props) => getTheme(props.themeMode).colors.tableHeader} !important;
  transition: background-color 0.3s ease;
  position: sticky;
  top: 0;
  z-index: 10;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

export const StyledHeaderCell = styled(TableCell)`
  background-color: ${(props) => getTheme(props.themeMode).colors.tableHeader} !important;
  color: #ffffff !important;
  font-weight: 600 !important;
  font-size: 0.9rem !important;
  padding: 12px 16px !important;
  border-bottom: none !important;

  @media (min-width: 960px) {
    font-size: 0.95rem !important;
    padding: 16px !important;
  }
`;

export const StyledTableRow = styled(TableRow)`
  transition: background-color 0.15s ease;

  &:hover {
    background-color: ${(props) => getTheme(props.themeMode).colors.hover};
  }
`;

export const StyledBodyCell = styled(TableCell)`
  font-size: 0.85rem !important;
  padding: 12px 16px !important;
  border-bottom: 1px solid ${(props) => getTheme(props.themeMode).colors.borderLight} !important;

  @media (min-width: 960px) {
    font-size: 0.95rem !important;
    padding: 16px !important;
  }
`;

export const NameCell = styled(StyledBodyCell)`
  font-weight: 500;
  color: ${(props) => getTheme(props.themeMode).colors.text.primary};
`;

export const TextCell = styled(StyledBodyCell)`
  color: ${(props) => getTheme(props.themeMode).colors.text.secondary};
`;

export const ActionsCell = styled(StyledBodyCell)`
  display: flex;
  justify-content: center;
  gap: 8px;
  flex-wrap: wrap;
`;

export const EmptyStateContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
`;

export const LoadingContainer = styled(Box)`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
  flex-direction: column;
  gap: 24px;
  background-color: ${(props) => getTheme(props.themeMode).colors.background};
  transition: background-color 0.3s ease;
`;

export const CardsContainer = styled(Box)`
  display: none;

  @media (max-width: 768px) {
    display: block;
    max-height: calc(100vh - 250px);
    overflow-y: auto;
    padding: 4px;

    /* Custom scrollbar for cards container */
    &::-webkit-scrollbar {
      width: 8px;
    }

    &::-webkit-scrollbar-track {
      background: ${(props) => getTheme(props.themeMode).colors.background};
      border-radius: 10px;
    }

    &::-webkit-scrollbar-thumb {
      background: ${(props) => 
        props.themeMode === "light" 
          ? "rgba(0, 0, 0, 0.2)" 
          : "rgba(255, 255, 255, 0.2)"};
      border-radius: 10px;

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
  }
`;

