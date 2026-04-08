import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { mockRestaurants, mockOrders, mockClients, dailyRevenueData, customerTypeData } from "@/data/mockData";
import {
  Store, CheckCircle2, DollarSign, Users, ShoppingBag, TrendingUp, XCircle, Clock,
} from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  PieChart, Pie, Cell, BarChart, Bar,
} from "recharts";

const openRestaurants = mockRestaurants.filter((r) => r.isOpen && r.isActive);
const activeRestaurants = mockRestaurants.filter((r) => r.isActive);
const totalOrdersToday = mockOrders.length;
const totalRevenueToday = mockOrders.reduce((sum, o) => sum + o.total, 0);
const newClientsToday = mockClients.filter((c) => !c.recurring).length;

const kpiCards = [
  { label: "Total de restaurantes", value: mockRestaurants.length, icon: Store, color: "text-primary", bg: "bg-primary/10" },
  { label: "Restaurantes ativos", value: activeRestaurants.length, icon: CheckCircle2, color: "text-success", bg: "bg-success/10" },
  { label: "Abertos agora", value: openRestaurants.length, icon: Clock, color: "text-info", bg: "bg-info/10" },
  { label: "Pedidos hoje", value: totalOrdersToday, icon: ShoppingBag, color: "text-warning", bg: "bg-warning/10" },
  { label: "Faturamento hoje", value: `R$ ${totalRevenueToday.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}`, icon: DollarSign, color: "text-success", bg: "bg-success/10" },
  { label: "Novos clientes hoje", value: newClientsToday, icon: Users, color: "text-info", bg: "bg-info/10" },
];

const openVsClosedData = [
  { name: "Abertos", value: openRestaurants.length, color: "hsl(142, 72%, 40%)" },
  { name: "Fechados", value: mockRestaurants.length - openRestaurants.length, color: "hsl(220, 10%, 75%)" },
];

const topRestaurantsByOrders = [...mockRestaurants]
  .sort((a, b) => b.orders - a.orders)
  .slice(0, 5);
const maxOrders = topRestaurantsByOrders[0]?.orders ?? 1;

const canceledOrders = mockOrders.filter((o) => o.status === "canceled");
const restaurantsWithCancelations = mockRestaurants.map((r) => ({
  ...r,
  cancelations: canceledOrders.filter((o) => o.restaurantId === r.id).length,
})).filter((r) => r.cancelations > 0).sort((a, b) => b.cancelations - a.cancelations);

const restaurantsWithoutOrders = mockRestaurants.filter(
  (r) => !mockOrders.some((o) => o.restaurantId === r.id)
);

const recentRestaurants = [...mockRestaurants].slice(-3).reverse();

export default function SuperAdminDashboard() {
  return (
    <div className="flex flex-col min-h-screen pb-20 md:pb-0">
      <AdminTopbar title="Painel da Plataforma" />

      <div className="flex-1 p-4 md:p-6 space-y-6">
        {/* Greeting */}
        <div>
          <h2 className="text-xl md:text-2xl font-semibold text-foreground">
            Visão geral da plataforma 🏢
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Gerencie restaurantes, acompanhe métricas e monitore a operação
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {kpiCards.map((kpi) => (
            <div key={kpi.label} className="admin-card p-4">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-2 ${kpi.bg}`}>
                <kpi.icon className={`w-4.5 h-4.5 ${kpi.color}`} />
              </div>
              <p className="text-xl font-bold text-foreground">{kpi.value}</p>
              <p className="text-xs text-muted-foreground">{kpi.label}</p>
            </div>
          ))}
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Pedidos por dia */}
          <div className="admin-card p-5">
            <h3 className="text-sm font-semibold text-foreground mb-4">Pedidos por dia (últimos 7 dias)</h3>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dailyRevenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="day" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                  <YAxis tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                  <Tooltip
                    formatter={(value: number) => [value, "Pedidos"]}
                    contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: "12px" }}
                  />
                  <Line type="monotone" dataKey="orders" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 4, fill: "hsl(var(--primary))" }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Restaurantes abertos vs fechados */}
          <div className="admin-card p-5">
            <h3 className="text-sm font-semibold text-foreground mb-4">Restaurantes abertos vs fechados</h3>
            <div className="flex items-center gap-8">
              <div className="w-36 h-36">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={openVsClosedData} innerRadius={35} outerRadius={60} paddingAngle={4} dataKey="value" stroke="none">
                      {openVsClosedData.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value: number) => [value, ""]}
                      contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: "12px" }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-3">
                {openVsClosedData.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm text-foreground">{item.name}</span>
                    <span className="text-sm font-semibold text-foreground ml-auto">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Top restaurants + customers */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top restaurantes por pedidos */}
          <div className="admin-card p-5">
            <h3 className="text-sm font-semibold text-foreground mb-4">Top restaurantes por pedidos</h3>
            <div className="space-y-3">
              {topRestaurantsByOrders.map((r, i) => (
                <div key={r.id} className="flex items-center gap-3">
                  <span className="text-xs font-bold text-muted-foreground w-4">{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-foreground truncate">{r.name}</span>
                      <span className="text-sm font-semibold text-foreground ml-2">{r.orders}</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-secondary overflow-hidden">
                      <div className="h-full rounded-full bg-primary/70" style={{ width: `${(r.orders / maxOrders) * 100}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Clientes novos vs recorrentes */}
          <div className="admin-card p-5">
            <h3 className="text-sm font-semibold text-foreground mb-4">Clientes da plataforma</h3>
            <div className="flex items-center gap-8">
              <div className="w-28 h-28">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={customerTypeData} innerRadius={30} outerRadius={50} paddingAngle={4} dataKey="value" stroke="none">
                      {customerTypeData.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value: number) => [`${value}%`, ""]}
                      contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: "12px" }}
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
        </div>

        {/* Bottom lists */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cancelamentos */}
          <div className="admin-card p-5">
            <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
              <XCircle className="w-4 h-4 text-destructive" />
              Mais cancelamentos hoje
            </h3>
            {restaurantsWithCancelations.length === 0 ? (
              <p className="text-sm text-muted-foreground">Nenhum cancelamento hoje</p>
            ) : (
              <div className="space-y-2">
                {restaurantsWithCancelations.map((r) => (
                  <div key={r.id} className="flex items-center justify-between py-1.5">
                    <span className="text-sm text-foreground">{r.name}</span>
                    <span className="status-badge-danger">{r.cancelations} cancelamento{r.cancelations > 1 ? "s" : ""}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sem pedidos */}
          <div className="admin-card p-5">
            <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-warning" />
              Sem pedidos hoje
            </h3>
            {restaurantsWithoutOrders.length === 0 ? (
              <p className="text-sm text-muted-foreground">Todos os restaurantes receberam pedidos</p>
            ) : (
              <div className="space-y-2">
                {restaurantsWithoutOrders.map((r) => (
                  <div key={r.id} className="flex items-center justify-between py-1.5">
                    <span className="text-sm text-foreground">{r.name}</span>
                    <span className={r.isOpen ? "status-badge-success" : "status-badge-neutral"}>
                      {r.isOpen ? "Aberto" : "Fechado"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Cadastrados recentemente */}
          <div className="admin-card p-5">
            <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-info" />
              Cadastrados recentemente
            </h3>
            {recentRestaurants.length === 0 ? (
              <p className="text-sm text-muted-foreground">Nenhum restaurante novo</p>
            ) : (
              <div className="space-y-2">
                {recentRestaurants.map((r) => (
                  <div key={r.id} className="flex items-center justify-between py-1.5">
                    <div>
                      <span className="text-sm text-foreground block">{r.name}</span>
                      <span className="text-xs text-muted-foreground">/{r.slug}</span>
                    </div>
                    <span className={r.isActive ? "status-badge-success" : "status-badge-danger"}>
                      {r.isActive ? "Ativo" : "Inativo"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
