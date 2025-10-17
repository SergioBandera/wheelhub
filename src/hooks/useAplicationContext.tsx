import { useContext } from "react";
import { AplicationContext } from "../context/AplicationContext";

export const useAplicationContext = () => {
  const context = useContext(AplicationContext);
  if (!context) {
    throw new Error(
      "useAplicationContext debe usarse dentro de AplicationProvider"
    );
  }
  return context;
};
