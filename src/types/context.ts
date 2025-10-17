import type { DataTableFilterMeta } from "primereact/datatable";
import type { ReactNode } from "react";

export interface User {
  id: number;
  name: string;
  email: string;
  birthdate: Date | null | string;
  rol: string;
  user: string;
  status: string;
  password?: string;
}
export interface Filters {
  name: { value: string; matchMode: string };
  email: { value: string; matchMode: string };
  rol: { value: string; matchMode: string };
}

export interface Context {
  isFetched: boolean;
  users: User[] | null;
  selectedUser?: User | null;
  filters: DataTableFilterMeta;
}

export interface AplicationContextType {
  context: Context;
  setContext: React.Dispatch<React.SetStateAction<Context>>;
}

export interface AplicationProviderProps {
  children: ReactNode;
}
