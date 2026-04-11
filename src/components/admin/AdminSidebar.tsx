import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard, ClipboardList, DollarSign, Store, Users, Settings, ChevronLeft, ChevronRight, UtensilsCrossed, Truck,
} from "lucide-react";
import { cn } from "@/lib/utils";

const adminNavItems = [
  { label: "Tela Inicial", icon: LayoutDashboard, path: "/admin" },
  { label: "Pedidos", icon: ClipboardList, path: "/admin/pedidos" },
  { label: "Restaurantes", icon: Store, path: "/admin/restaurantes" },
  { label: "Clientes", icon: Users, path: "/admin/clientes" },
  { label: "Financeiro", icon: DollarSign, path: "/admin/financeiro" },
  { label: "Configurações", icon: Settings, path: "/admin/configuracoes" },
];

const painelNavItems = [
  { label: "Tela Inicial", icon: LayoutDashboard, path: "" },
  { label: "Pedidos", icon: ClipboardList, path: "/pedidos" },
  { label: "Cardápio", icon: UtensilsCrossed, path: "/cardapio" },
  { label: "Delivery", icon: Truck, path: "/delivery" },
  { label: "Financeiro", icon: DollarSign, path: "/financeiro" },
];

interface AdminSidebarProps {
  variant?: "admin" | "painel";
  basePath?: string;
}

export function AdminSidebar({ variant = "admin", basePath = "" }: AdminSidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const navItems = variant === "admin"
    ? adminNavItems
    : painelNavItems.map((item) => ({ ...item, path: basePath + item.path }));

  const isActive = (path: string) => {
    const base = variant === "admin" ? "/admin" : basePath;
    return path === base ? location.pathname === base : location.pathname.startsWith(path);
  };

  const brandLabel = variant === "painel" ? "Painel" : "FoodAdmin";

  return (
    <aside
      className={cn(
        "hidden md:flex flex-col h-screen bg-card border-r border-border/60 transition-all duration-300 sticky top-0",
        collapsed ? "w-[72px]" : "w-[250px]"
      )}
    >
      <div className="h-16 flex items-center px-4 border-b border-border/60">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
            <UtensilsCrossed className="w-4 h-4 text-primary-foreground" />
          </div>
          {!collapsed && (
            <span className="text-base font-semibold text-foreground truncate">{brandLabel}</span>
          )}
        </div>
      </div>

      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const active = isActive(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150",
                active
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-accent/60 hover:text-foreground"
              )}
            >
              <item.icon className={cn("w-5 h-5 flex-shrink-0", active && "text-primary")} />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-border/60">
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="w-full flex items-center justify-center py-2 rounded-lg text-muted-foreground hover:bg-accent/60 hover:text-foreground transition-colors"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>
    </aside>
  );
}
