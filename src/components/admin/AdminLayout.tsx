import { useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  UtensilsCrossed,
  DollarSign,
  Store,
  Users,
  Settings,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AdminSidebar } from "./AdminSidebar";
import { useRole } from "@/contexts/RoleContext";

const mainNavItems = [
  { label: "Início", icon: LayoutDashboard, path: "/admin" },
  { label: "Pedidos", icon: ClipboardList, path: "/admin/pedidos" },
  { label: "Cardápio", icon: UtensilsCrossed, path: "/admin/cardapio" },
  { label: "Financeiro", icon: DollarSign, path: "/admin/financeiro" },
];

const superAdminItems = [
  { label: "Restaurantes", icon: Store, path: "/admin/restaurantes" },
  { label: "Clientes", icon: Users, path: "/admin/clientes" },
  { label: "Config", icon: Settings, path: "/admin/configuracoes" },
];

export function AdminLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { role } = useRole();

  const isActive = (path: string) =>
    path === "/admin" ? location.pathname === "/admin" : location.pathname.startsWith(path);

  const allItems = role === "super_admin" ? [...mainNavItems, ...superAdminItems] : mainNavItems;

  return (
    <div className="flex min-h-screen w-full bg-background">
      <AdminSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Outlet />
      </div>

      {/* Mobile bottom nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border/60 z-40">
        <div className="flex items-center justify-around py-2">
          {mainNavItems.map((item) => {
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
          {role === "super_admin" && (
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="flex flex-col items-center gap-0.5 px-2 py-1 text-xs text-muted-foreground"
            >
              <Menu className="w-5 h-5" />
              <span>Mais</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-foreground/20" onClick={() => setMobileMenuOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-64 bg-card border-l border-border/60 p-4">
            <div className="flex justify-end mb-4">
              <button onClick={() => setMobileMenuOpen(false)}>
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>
            <nav className="space-y-1">
              {superAdminItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                    isActive(item.path) ? "bg-sidebar-accent text-primary" : "text-muted-foreground hover:bg-accent"
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}
