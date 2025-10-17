import { createContext } from "react";
import type { AplicationContextType, Context } from "../types/context";

const defaultContext: Context = {
  isFetched: false,
  users: null,
  selectedUser: null,
  filters: {
    name: { value: "", matchMode: "contains" },
    email: { value: "", matchMode: "contains" },
    rol: { value: "", matchMode: "contains" },
  },
};

const defaultAplicationContext: AplicationContextType = {
  context: defaultContext,
  setContext: () => {},
};

export const AplicationContext = createContext<AplicationContextType>(
  defaultAplicationContext
);
