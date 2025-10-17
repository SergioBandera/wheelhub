import { useState, useMemo } from "react";

import { AplicationContext } from "./AplicationContext";
import type { AplicationProviderProps, Context } from "../types/context";

export const AplicationProvider = ({ children }: AplicationProviderProps) => {
  const [context, setContext] = useState<Context>({
    isFetched: false,
    users: null,
    filters: {
      name: { value: "", matchMode: "contains" },
      email: { value: "", matchMode: "contains" },
      rol: { value: "", matchMode: "contains" },
    },
  });

  const value = useMemo(() => ({ context, setContext }), [context]);

  return (
    <AplicationContext.Provider value={value}>
      {children}
    </AplicationContext.Provider>
  );
};
