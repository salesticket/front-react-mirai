import { useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  UtensilsCrossed,
  DollarSign,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AdminSidebar } from "./AdminSidebar";

const painelNavItems = [
  { label: "Início", icon: LayoutDashboard, path: "/painel" },
  { label: "Pedidos", icon: ClipboardList, path: "/painel/pedidos" },
  { label: "Cardápio", icon: UtensilsCrossed, path: "/painel/cardapio" },
  { label: "Financeiro", icon: DollarSign, path: "/painel/financeiro" },
];

export function PainelLayout() {
  const location = useLocation();

  const isActive = (path: string) =>
    path === "/painel" ? location.pathname === "/painel" : location.pathname.startsWith(path);

  return (
    <div className="flex min-h-screen w-full bg-background">
      <AdminSidebar variant="painel" />

      <div className="flex-1 flex flex-col min-w-0">
        <Outlet />
      </div>

      {/* Mobile bottom nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border/60 z-40">
        <div className="flex items-center justify-around py-2">
          {painelNavItems.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex flex-col items-center gap-0.5 px-2 py-1 text-xs transition-colors",
                  active ? "text-primary" : "text-muted-foreground"
                )}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
