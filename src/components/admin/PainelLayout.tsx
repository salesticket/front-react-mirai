import { Outlet, Link, useLocation, useParams } from "react-router-dom";
import {
  LayoutDashboard, ClipboardList, UtensilsCrossed, DollarSign, Truck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AdminSidebar } from "./AdminSidebar";

export function PainelLayout() {
  const location = useLocation();
  const { slug } = useParams();
  const basePath = `/painel/${slug}`;

  const painelNavItems = [
    { label: "Início", icon: LayoutDashboard, path: basePath },
    { label: "Pedidos", icon: ClipboardList, path: `${basePath}/pedidos` },
    { label: "Cardápio", icon: UtensilsCrossed, path: `${basePath}/cardapio` },
    { label: "Delivery", icon: Truck, path: `${basePath}/delivery` },
    { label: "Financeiro", icon: DollarSign, path: `${basePath}/financeiro` },
  ];

  const isActive = (path: string) =>
    path === basePath ? location.pathname === basePath : location.pathname.startsWith(path);

  return (
    <div className="flex min-h-screen w-full bg-background">
      <AdminSidebar variant="painel" basePath={basePath} />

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
