import React from "react";
import { MainTable } from "./table/MainTable";
import { ToggleTheme } from "./components/ToggleTheme";

export const App = () => {
  return (
    <>
      <ToggleTheme />
      <MainTable />
    </>
  );
};
