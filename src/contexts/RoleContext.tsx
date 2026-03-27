import React, { createContext, useContext, useState } from "react";

export type UserRole = "super_admin" | "restaurant_owner";

interface RoleContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  restaurantName: string;
}

const RoleContext = createContext<RoleContextType>({
  role: "super_admin",
  setRole: () => {},
  restaurantName: "Açaí da Vila",
});

export const RoleProvider = ({ children }: { children: React.ReactNode }) => {
  const [role, setRole] = useState<UserRole>("super_admin");
  const restaurantName = "Açaí da Vila";

  return (
    <RoleContext.Provider value={{ role, setRole, restaurantName }}>
      {children}
    </RoleContext.Provider>
  );
};

export const useRole = () => useContext(RoleContext);
