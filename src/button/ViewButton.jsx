import React, { useState } from "react";
import { Tooltip } from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { StyledIconButton, StyledModal, ModalContent } from "../styles/ViewButton.styles";
import { TableCard } from "../table/card/TableCard";
import { useTheme } from "../context/ThemeContext";

export const ViewButton = ({ employee }) => {
  const [open, setOpen] = useState(false);
  const { themeMode } = useTheme();

  const handleOpen = () => {
    setOpen(!open);
  };

  return (
    <>
      <Tooltip title="Ver detalles" arrow>
        <StyledIconButton onClick={handleOpen} themeMode={themeMode}>
          <VisibilityIcon sx={{ fontSize: { xs: "1.2rem", md: "1.4rem" } }} />
        </StyledIconButton>
      </Tooltip>
      <StyledModal open={open} onClose={handleOpen}>
        <ModalContent>
          <TableCard employee={employee} />
        </ModalContent>
      </StyledModal>
    </>
  );
};
