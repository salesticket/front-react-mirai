import React, { createContext, useContext, useState } from "react";
import type { UserRole } from "@/data/mockData";

interface RoleContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  restaurantName: string;
  restaurantId: string;
}

const RoleContext = createContext<RoleContextType>({
  role: "ADMIN",
  setRole: () => {},
  restaurantName: "Açaí da Vila",
  restaurantId: "r1",
});

export const RoleProvider = ({ children }: { children: React.ReactNode }) => {
  const [role, setRole] = useState<UserRole>("ADMIN");
  const restaurantName = "Açaí da Vila";
  const restaurantId = "r1";

  return (
    <RoleContext.Provider value={{ role, setRole, restaurantName, restaurantId }}>
      {children}
    </RoleContext.Provider>
  );
};

export const useRole = () => useContext(RoleContext);
