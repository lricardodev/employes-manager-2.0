import React from "react";
import { Tooltip } from "@mui/material";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import { StyledToggleButton } from "../styles/ToggleTheme.styles";
import { useTheme } from "../context/ThemeContext";

export const ToggleTheme = () => {
  const { themeMode, toggleTheme } = useTheme();

  return (
    <Tooltip title={themeMode === "light" ? "Cambiar a modo oscuro" : "Cambiar a modo claro"} arrow>
      <StyledToggleButton onClick={toggleTheme} themeMode={themeMode}>
        {themeMode === "light" ? (
          <DarkModeIcon sx={{ fontSize: "1.5rem" }} />
        ) : (
          <LightModeIcon sx={{ fontSize: "1.5rem" }} />
        )}
      </StyledToggleButton>
    </Tooltip>
  );
};

