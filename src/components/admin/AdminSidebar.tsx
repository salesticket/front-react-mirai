import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  UtensilsCrossed,
  DollarSign,
  Store,
  Users,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useRole } from "@/contexts/RoleContext";

const mainNavItems = [
  { label: "Tela Inicial", icon: LayoutDashboard, path: "/admin" },
  { label: "Pedidos", icon: ClipboardList, path: "/admin/pedidos" },
  { label: "Cardápio", icon: UtensilsCrossed, path: "/admin/cardapio" },
  { label: "Financeiro", icon: DollarSign, path: "/admin/financeiro" },
];

const superAdminItems = [
  { label: "Restaurantes", icon: Store, path: "/admin/restaurantes" },
  { label: "Clientes", icon: Users, path: "/admin/clientes" },
  { label: "Configurações", icon: Settings, path: "/admin/configuracoes" },
];

const painelNavItems = [
  { label: "Tela Inicial", icon: LayoutDashboard, path: "/painel" },
  { label: "Pedidos", icon: ClipboardList, path: "/painel/pedidos" },
  { label: "Cardápio", icon: UtensilsCrossed, path: "/painel/cardapio" },
  { label: "Financeiro", icon: DollarSign, path: "/painel/financeiro" },
  { label: "Configurações", icon: Settings, path: "/painel/configuracoes" },
];

interface AdminSidebarProps {
  variant?: "admin" | "painel";
}

export function AdminSidebar({ variant = "admin" }: AdminSidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const { role } = useRole();

  const basePath = variant === "painel" ? "/painel" : "/admin";

  const isActive = (path: string) =>
    path === basePath ? location.pathname === basePath : location.pathname.startsWith(path);

  let navItems: typeof mainNavItems;
  if (variant === "painel") {
    navItems = painelNavItems;
  } else {
    navItems = role === "ADMIN" ? [...mainNavItems, ...superAdminItems] : mainNavItems;
  }

  const brandLabel = variant === "painel" ? "Painel" : "FoodAdmin";

  return (
    <aside
      className={cn(
        "hidden md:flex flex-col h-screen bg-card border-r border-border/60 transition-all duration-300 sticky top-0",
        collapsed ? "w-[72px]" : "w-[250px]"
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center px-4 border-b border-border/60">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
            <UtensilsCrossed className="w-4 h-4 text-primary-foreground" />
          </div>
          {!collapsed && (
            <span className="text-base font-semibold text-foreground truncate">
              {brandLabel}
            </span>
          )}
        </div>
      </div>

      {/* Nav */}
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

      {/* Collapse toggle */}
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
