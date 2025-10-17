import type { PrintStatus } from "../types";

export const printStatus = (status: string): PrintStatus => {
  const printColumn: Record<string, PrintStatus> = {
    onRevision: { text: "En Revisión", severity: "warning" },
    pending: { text: "Pendiente", severity: "danger" },
    verified: { text: "Verificado", severity: "success" },
  };
  return printColumn[status];
};
