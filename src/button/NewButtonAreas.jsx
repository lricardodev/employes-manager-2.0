import React, { useContext, useEffect, useState } from "react";
import { Tooltip } from "@mui/material";
import HomeRepairServiceIcon from "@mui/icons-material/HomeRepairService";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import { Table, TableBody } from "@mui/material";
import { EmployeeContext } from "../context/EmployeeContext";
import { useTheme } from "../context/ThemeContext";
import {
  StyledIconButton,
  StyledModal,
  ModalContent,
  StyledPaper,
  ModalTitle,
  StyledTableContainer,
  StyledTableRow,
  StyledTableCell,
  CheckboxCell,
  ButtonContainer,
  CancelButton,
  SaveButton,
} from "../styles/NewButtonAreas.styles";

export const NewButtonAreas = ({ areaData, employee }) => {
  const { userGet, updateUser, fetchUserById } = useContext(EmployeeContext);
  const { themeMode } = useTheme();
  const [toggle, setToggle] = useState(false);
  const [checkedItems, setCheckedItems] = useState({});

  const handleToggle = (e) => {
    if (e) {
      e.stopPropagation();
    }
    setToggle(!toggle);
  };

  const handleCheckboxChange = (id) => {
    setCheckedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleSave = async () => {
    if (!userGet) return;
    const selectedAreas = Object.keys(checkedItems).filter((id) => checkedItems[id]);
    const updatedUser = {
      ...userGet,
      usrAreas: selectedAreas,
    };
    await updateUser(employee.id, updatedUser);
    await fetchUserById(employee.id);
    setToggle(false);
  };

  useEffect(() => {
    if (userGet && userGet.usrAreas) {
      const initialCheckedItems = userGet.usrAreas.reduce((acc, id) => {
        acc[id] = true;
        return acc;
      }, {});
      setCheckedItems(initialCheckedItems);
    }
  }, [userGet]);

  return (
    <>
      <Tooltip title="Gestionar áreas" arrow>
        <StyledIconButton onClick={handleToggle} themeMode={themeMode}>
          <HomeRepairServiceIcon sx={{ fontSize: { xs: "1.2rem", md: "1.4rem" } }} />
        </StyledIconButton>
      </Tooltip>

      <StyledModal open={toggle} onClose={handleToggle}>
        <ModalContent>
          <StyledPaper themeMode={themeMode}>
            <ModalTitle variant="h5" themeMode={themeMode}>
              Áreas Asociadas
            </ModalTitle>
            <StyledTableContainer themeMode={themeMode}>
              <Table size="small">
                <TableBody>
                  {areaData.map((area) => (
                    <StyledTableRow key={area.id} themeMode={themeMode}>
                      <CheckboxCell themeMode={themeMode}>
                        <StyledIconButton
                          onClick={() => handleCheckboxChange(area.id)}
                          themeMode={themeMode}
                          size="small"
                        >
                          {checkedItems[area.id] ? (
                            <CheckBoxIcon sx={{ fontSize: "1.2rem" }} />
                          ) : (
                            <CheckBoxOutlineBlankIcon sx={{ fontSize: "1.2rem" }} />
                          )}
                        </StyledIconButton>
                      </CheckboxCell>
                      <StyledTableCell themeMode={themeMode}>{area.joaName}</StyledTableCell>
                    </StyledTableRow>
                  ))}
                </TableBody>
              </Table>
            </StyledTableContainer>
            <ButtonContainer>
              <CancelButton onClick={handleToggle} themeMode={themeMode}>
                Cancelar
              </CancelButton>
              <SaveButton variant="contained" onClick={handleSave} themeMode={themeMode}>
                Guardar
              </SaveButton>
            </ButtonContainer>
          </StyledPaper>
        </ModalContent>
      </StyledModal>
    </>
  );
};
