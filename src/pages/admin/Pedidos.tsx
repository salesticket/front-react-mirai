import { useState } from "react";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { mockOrders, type Order, paymentMethodLabel } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { Search, Bike, ShoppingBag, Clock, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from "recharts";
import { OrderDetailSheet } from "@/components/admin/OrderDetailSheet";

const statusFilter = ["Todos", "Novos", "Em preparo", "Finalizados", "Cancelados"];
const statusMap: Record<string, string> = {
  Todos: "all",
  Novos: "new",
  "Em preparo": "preparing",
  Finalizados: "delivered",
  Cancelados: "canceled",
};

const ordersByDayData = [
  { day: "Seg", count: 28 },
  { day: "Ter", count: 32 },
  { day: "Qua", count: 22 },
  { day: "Qui", count: 38 },
  { day: "Sex", count: 48 },
  { day: "Sáb", count: 55 },
  { day: "Dom", count: 42 },
];

export default function Pedidos() {
  const [active, setActive] = useState("Todos");
  const [search, setSearch] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [acceptedOrders, setAcceptedOrders] = useState<Set<string>>(new Set());

  const filtered = mockOrders.filter((o) => {
    const matchStatus = statusMap[active] === "all" || o.status === statusMap[active];
    const matchSearch = o.number.includes(search) || o.customerName.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const handleAccept = (orderId: string) => {
    setAcceptedOrders((prev) => new Set([...prev, orderId]));
  };

  return (
    <div className="flex flex-col min-h-screen pb-20 md:pb-0">
      <AdminTopbar title="Pedidos" />

      <div className="flex-1 p-4 md:p-6 space-y-6">
        {/* KPI cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="admin-card p-4">
            <p className="text-2xl font-bold text-foreground">{mockOrders.length}</p>
            <p className="text-xs text-muted-foreground">Total hoje</p>
          </div>
          <div className="admin-card p-4">
            <p className="text-2xl font-bold text-success">42</p>
            <p className="text-xs text-muted-foreground">Finalizados</p>
          </div>
          <div className="admin-card p-4">
            <p className="text-2xl font-bold text-warning">8</p>
            <p className="text-xs text-muted-foreground">Em preparo</p>
          </div>
          <div className="admin-card p-4">
            <p className="text-2xl font-bold text-destructive">3</p>
            <p className="text-xs text-muted-foreground">Cancelados</p>
          </div>
        </div>

        {/* Chart */}
        <div className="admin-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Pedidos por dia</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ordersByDayData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                <YAxis tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: "12px" }} />
                <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por número ou cliente..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-input bg-card text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div className="flex gap-1 flex-wrap">
            {statusFilter.map((s) => (
              <button
                key={s}
                onClick={() => setActive(s)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-medium transition-colors",
                  active === s ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-accent"
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Order list */}
        <div className="space-y-2">
          {filtered.length === 0 && (
            <div className="text-center py-16 text-muted-foreground">
              <p className="text-sm">Nenhum pedido encontrado</p>
            </div>
          )}
          {filtered.map((order) => {
            const accepted = acceptedOrders.has(order.id);
            const showValues = accepted || order.status !== "new";
            return (
              <div
                key={order.id}
                className="admin-card p-4 flex flex-col md:flex-row md:items-center gap-3 cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => setSelectedOrder(order)}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-bold text-foreground">{order.number}</span>
                    <span
                      className={cn(
                        "status-badge",
                        order.status === "new" ? "status-badge-warning"
                          : order.status === "preparing" ? "status-badge-info"
                          : order.status === "delivered" ? "status-badge-success"
                          : "status-badge-danger"
                      )}
                    >
                      {order.status === "new" ? "Novo" : order.status === "preparing" ? "Em preparo" : order.status === "delivered" ? "Finalizado" : "Cancelado"}
                    </span>
                    <span className="status-badge-neutral">
                      {order.type === "delivery" ? <><Bike className="w-3 h-3" /> Entrega</> : <><ShoppingBag className="w-3 h-3" /> Retirada</>}
                    </span>
                    <span className="status-badge-neutral capitalize text-xs">{order.channel}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {order.customerName} · {order.items.map((i) => `${i.quantity}× ${i.productName}`).join(", ")}
                  </p>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="w-3.5 h-3.5" />
                    <span>há {order.minutesAgo} min</span>
                  </div>
                  {showValues ? (
                    <>
                      <span className="font-semibold text-foreground">R$ {order.total.toFixed(2)}</span>
                      <span className={order.payment.status === "approved" ? "status-badge-success" : "status-badge-warning"}>
                        {order.payment.status === "approved" ? "Pago" : "Pendente"}
                      </span>
                    </>
                  ) : (
                    <span className="flex items-center gap-1 text-xs text-warning">
                      <AlertTriangle className="w-3 h-3" /> Aceite para ver valores
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Order Detail Sheet */}
      <OrderDetailSheet
        order={selectedOrder}
        open={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
        accepted={selectedOrder ? acceptedOrders.has(selectedOrder.id) : false}
        onAccept={handleAccept}
      />
    </div>
  );
}
