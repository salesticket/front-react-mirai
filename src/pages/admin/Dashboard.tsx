import { useState } from "react";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { useRole } from "@/contexts/RoleContext";
import {
  CheckCircle2,
  Clock,
  XCircle,
  Timer,
  TrendingUp,
  Bike,
  ShoppingBag,
  ChevronRight,
  MapPin,
  ClipboardList,
} from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { mockOrders, customerTypeData, type MockOrder } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";

const statusCards = [
  { label: "Finalizados", value: 42, icon: CheckCircle2, color: "text-success", bg: "bg-success/10", delta: "+5" },
  { label: "Em preparo", value: 8, icon: Clock, color: "text-warning", bg: "bg-warning/10", delta: "+2" },
  { label: "Cancelados", value: 3, icon: XCircle, color: "text-destructive", bg: "bg-destructive/10", delta: "-1" },
];

const topProducts = [
  { name: "Açaí 500ml", qty: 38, max: 45 },
  { name: "Açaí 300ml", qty: 32, max: 45 },
  { name: "Granola extra", qty: 25, max: 45 },
];

type OrderTab = "new" | "preparing" | "done";

export default function AdminDashboard() {
  const { restaurantName } = useRole();
  const [activeTab, setActiveTab] = useState<OrderTab>("new");
  const [selectedOrder, setSelectedOrder] = useState<MockOrder | null>(null);
  const [acceptedOrders, setAcceptedOrders] = useState<Set<string>>(new Set());

  const ordersByTab = {
    new: mockOrders.filter((o) => o.status === "new"),
    preparing: mockOrders.filter((o) => o.status === "preparing"),
    done: mockOrders.filter((o) => o.status === "done"),
  };

  const tabs: { key: OrderTab; label: string; count: number }[] = [
    { key: "new", label: "Novos", count: ordersByTab.new.length },
    { key: "preparing", label: "Em preparo", count: ordersByTab.preparing.length },
    { key: "done", label: "Finalizados", count: ordersByTab.done.length },
  ];

  const handleAccept = (orderId: string) => {
    setAcceptedOrders((prev) => new Set([...prev, orderId]));
  };

  // Operating hours progress
  const now = 14.5; // 14:30
  const openTime = 10;
  const closeTime = 22;
  const progress = ((now - openTime) / (closeTime - openTime)) * 100;

  return (
    <div className="flex flex-col min-h-screen pb-20 md:pb-0">
      <AdminTopbar title="Tela Inicial" />

      <div className="flex-1 p-4 md:p-6">
        {/* Greeting */}
        <div className="mb-6">
          <h2 className="text-xl md:text-2xl font-semibold text-foreground">
            Olá, {restaurantName} 👋
          </h2>
          <p className="text-sm text-muted-foreground mt-1">Aqui está o resumo do seu dia</p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          {/* LEFT SIDE — Metrics */}
          <div className="xl:col-span-5 space-y-5">
            {/* Operating Hours */}
            <div className="admin-card p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-foreground">Horário de funcionamento</h3>
                <span className="status-badge-success">
                  <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse-dot" />
                  Aberto
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                <span>10:00</span>
                <span>22:00</span>
              </div>
              <div className="w-full h-2 rounded-full bg-secondary overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary/80 to-primary transition-all"
                  style={{ width: `${Math.min(progress, 100)}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2">Agora: 14:30</p>
            </div>

            {/* Order Status Summary */}
            <div className="grid grid-cols-3 gap-3">
              {statusCards.map((card) => (
                <div key={card.label} className="admin-card p-4">
                  <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center mb-2", card.bg)}>
                    <card.icon className={cn("w-4 h-4", card.color)} />
                  </div>
                  <p className="text-xl font-bold text-foreground">{card.value}</p>
                  <p className="text-xs text-muted-foreground">{card.label}</p>
                  <span className={cn("text-xs font-medium mt-1 inline-block", card.value > 5 ? "text-success" : "text-muted-foreground")}>
                    {card.delta} vs ontem
                  </span>
                </div>
              ))}
            </div>

            {/* Avg Prep Time */}
            <div className="admin-card p-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-info/10 flex items-center justify-center">
                  <Timer className="w-5 h-5 text-info" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">20 min</p>
                  <p className="text-xs text-muted-foreground">Tempo médio de preparo</p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-2">Baseado nos últimos 50 pedidos</p>
            </div>

            {/* Customers Donut */}
            <div className="admin-card p-5">
              <h3 className="text-sm font-semibold text-foreground mb-4">Clientes</h3>
              <div className="flex items-center gap-6">
                <div className="w-28 h-28">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={customerTypeData}
                        innerRadius={30}
                        outerRadius={50}
                        paddingAngle={4}
                        dataKey="value"
                        stroke="none"
                      >
                        {customerTypeData.map((entry, i) => (
                          <Cell key={i} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value: number) => [`${value}%`, ""]}
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                          fontSize: "12px",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-3">
                  {customerTypeData.map((item) => (
                    <div key={item.name} className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-sm text-foreground">{item.name}</span>
                      <span className="text-sm font-semibold text-foreground ml-auto">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Top Products */}
            <div className="admin-card p-5">
              <h3 className="text-sm font-semibold text-foreground mb-4">Top produtos hoje</h3>
              <div className="space-y-3">
                {topProducts.map((p, i) => (
                  <div key={p.name} className="flex items-center gap-3">
                    <span className="text-xs font-bold text-muted-foreground w-4">{i + 1}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-foreground truncate">{p.name}</span>
                        <span className="text-sm font-semibold text-foreground ml-2">{p.qty}</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-secondary overflow-hidden">
                        <div
                          className="h-full rounded-full bg-primary/70"
                          style={{ width: `${(p.qty / p.max) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE — Orders */}
          <div className="xl:col-span-7">
            <div className="admin-card p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-semibold text-foreground">Pedidos hoje</h3>
                  <span className="status-badge-neutral">{mockOrders.length}</span>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex gap-1 p-1 bg-secondary rounded-lg mb-4">
                {tabs.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={cn(
                      "flex-1 flex items-center justify-center gap-1.5 py-2 rounded-md text-sm font-medium transition-all",
                      activeTab === tab.key
                        ? "bg-card text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {tab.label}
                    <span
                      className={cn(
                        "text-xs px-1.5 py-0.5 rounded-full",
                        activeTab === tab.key ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                      )}
                    >
                      {tab.count}
                    </span>
                  </button>
                ))}
              </div>

              {/* Order list */}
              <div className="space-y-3 max-h-[calc(100vh-320px)] overflow-y-auto pr-1">
                {ordersByTab[activeTab].length === 0 && (
                  <div className="text-center py-12 text-muted-foreground">
                    <ClipboardList className="w-10 h-10 mx-auto mb-2 opacity-40" />
                    <p className="text-sm">Nenhum pedido nesta categoria</p>
                  </div>
                )}
                {ordersByTab[activeTab].map((order) => {
                  const accepted = acceptedOrders.has(order.id);
                  return (
                    <div
                      key={order.id}
                      className="admin-card p-4 cursor-pointer hover:shadow-md transition-shadow"
                      onClick={() => setSelectedOrder(order)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-bold text-foreground">{order.number}</span>
                        <span className="text-xs text-muted-foreground">há {order.minutesAgo} min</span>
                      </div>

                      <div className="flex flex-wrap gap-1.5 mb-2">
                        <span className={order.isRecurring ? "status-badge-info" : "status-badge-neutral"}>
                          {order.isRecurring ? "Cliente recorrente" : "Novo cliente"}
                        </span>
                        <span className="status-badge-neutral">
                          {order.type === "delivery" ? (
                            <><Bike className="w-3 h-3" /> Entrega</>
                          ) : (
                            <><ShoppingBag className="w-3 h-3" /> Retirada</>
                          )}
                        </span>
                      </div>

                      <p className="text-sm text-muted-foreground mb-2">
                        {order.items.map((it) => `${it.qty}× ${it.name}`).join(" · ")}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className={order.paymentStatus === "paid" ? "status-badge-success" : "status-badge-warning"}>
                            {order.paymentStatus === "paid" ? "Pago" : "Cobrar na " + (order.type === "delivery" ? "entrega" : "retirada")}
                          </span>
                          <span className="text-sm font-semibold text-foreground">
                            R$ {order.total.toFixed(2)}
                          </span>
                        </div>
                      </div>

                      {order.status === "new" && !accepted && (
                        <div className="flex gap-2 mt-3">
                          <Button
                            size="sm"
                            className="flex-1"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleAccept(order.id);
                            }}
                          >
                            Aceitar pedido
                          </Button>
                          <Button size="sm" variant="outline" className="text-destructive border-destructive/30 hover:bg-destructive/10"
                            onClick={(e) => e.stopPropagation()}
                          >
                            Recusar
                          </Button>
                        </div>
                      )}

                      {order.status === "new" && accepted && (
                        <div className="mt-3">
                          <Button size="sm" className="w-full" variant="outline">
                            {order.type === "delivery" ? "Despachar pedido" : "Pedido entregue"}
                          </Button>
                        </div>
                      )}

                      {order.status === "preparing" && (
                        <div className="mt-3">
                          <Button size="sm" className="w-full" variant="outline">
                            {order.type === "delivery" ? "Despachar pedido" : "Pedido entregue"}
                          </Button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Order Detail Sheet */}
      <Sheet open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <SheetContent className="w-full sm:max-w-md overflow-y-auto">
          {selectedOrder && (
            <>
              <SheetHeader>
                <SheetTitle className="flex items-center justify-between">
                  <span>Pedido {selectedOrder.number}</span>
                  <span
                    className={cn(
                      "status-badge",
                      selectedOrder.status === "new" && !acceptedOrders.has(selectedOrder.id)
                        ? "status-badge-warning"
                        : selectedOrder.status === "preparing" || acceptedOrders.has(selectedOrder.id)
                        ? "status-badge-info"
                        : selectedOrder.status === "done"
                        ? "status-badge-success"
                        : "status-badge-danger"
                    )}
                  >
                    {selectedOrder.status === "new" && !acceptedOrders.has(selectedOrder.id)
                      ? "Pendente"
                      : selectedOrder.status === "preparing" || acceptedOrders.has(selectedOrder.id)
                      ? "Em preparo"
                      : selectedOrder.status === "done"
                      ? "Finalizado"
                      : "Cancelado"}
                  </span>
                </SheetTitle>
              </SheetHeader>

              <div className="mt-6 space-y-6">
                {/* If not accepted, show alert */}
                {selectedOrder.status === "new" && !acceptedOrders.has(selectedOrder.id) && (
                  <div className="p-3 rounded-lg bg-warning/10 border border-warning/20 text-sm text-warning">
                    Aceite o pedido para visualizar os dados completos do cliente.
                    <p className="text-xs mt-1 opacity-80">Você tem 5 minutos para aceitar.</p>
                  </div>
                )}

                {/* Time */}
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>há {selectedOrder.minutesAgo} min</span>
                </div>

                {/* Customer */}
                <div>
                  <h4 className="text-xs font-medium text-muted-foreground mb-1">Cliente</h4>
                  <p className="text-sm font-medium text-foreground">{selectedOrder.customerName}</p>
                </div>

                {/* Address */}
                {selectedOrder.address && (acceptedOrders.has(selectedOrder.id) || selectedOrder.status !== "new") && (
                  <div>
                    <h4 className="text-xs font-medium text-muted-foreground mb-1 flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> Endereço
                    </h4>
                    <p className="text-sm text-foreground">
                      {selectedOrder.address.street}, {selectedOrder.address.number}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {selectedOrder.address.neighborhood} · CEP {selectedOrder.address.cep}
                    </p>
                    {selectedOrder.address.reference && (
                      <p className="text-xs text-muted-foreground mt-0.5">Ref: {selectedOrder.address.reference}</p>
                    )}
                  </div>
                )}

                {/* Items */}
                <div>
                  <h4 className="text-xs font-medium text-muted-foreground mb-2">Itens</h4>
                  <div className="space-y-2">
                    {selectedOrder.items.map((item, i) => (
                      <div key={i} className="flex items-center justify-between text-sm">
                        <span className="text-foreground">
                          {item.qty}× {item.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Payment */}
                <div>
                  <h4 className="text-xs font-medium text-muted-foreground mb-1">Pagamento</h4>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-foreground capitalize">
                      {selectedOrder.paymentMethod === "pix" ? "Pix" : selectedOrder.paymentMethod === "card" ? "Cartão" : "Dinheiro"}
                    </span>
                    <span className={selectedOrder.paymentStatus === "paid" ? "status-badge-success" : "status-badge-warning"}>
                      {selectedOrder.paymentStatus === "paid" ? "Pago" : "Cobrar do cliente"}
                    </span>
                  </div>
                  <p className="text-lg font-bold text-foreground mt-1">R$ {selectedOrder.total.toFixed(2)}</p>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-border space-y-2">
                  {selectedOrder.status === "new" && !acceptedOrders.has(selectedOrder.id) && (
                    <Button className="w-full" onClick={() => handleAccept(selectedOrder.id)}>
                      Aceitar pedido
                    </Button>
                  )}
                  {(selectedOrder.status === "preparing" || acceptedOrders.has(selectedOrder.id)) && (
                    <Button className="w-full">
                      {selectedOrder.type === "delivery" ? "Despachar pedido" : "Pedido entregue"}
                    </Button>
                  )}
                  {selectedOrder.status !== "done" && selectedOrder.status !== "canceled" && (
                    <Button variant="outline" className="w-full text-destructive border-destructive/30 hover:bg-destructive/10">
                      Cancelar pedido
                    </Button>
                  )}
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
