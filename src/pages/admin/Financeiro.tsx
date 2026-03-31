import { useState } from "react";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { dailyRevenueData } from "@/data/mockData";
import { DollarSign, TrendingUp, CreditCard, AlertTriangle, Calendar } from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  BarChart, Bar,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

const periodOptions = [
  { label: "Hoje", key: "today" },
  { label: "Ontem", key: "yesterday" },
  { label: "Últimos 7 dias", key: "7d" },
  { label: "Últimos 15 dias", key: "15d" },
  { label: "Últimos 30 dias", key: "30d" },
  { label: "Mês anterior", key: "last_month" },
  { label: "Personalizado", key: "custom" },
];

const kpisByPeriod: Record<string, typeof defaultKpis> = {};
const defaultKpis = [
  { label: "Total faturado", value: "R$ 11.750", icon: DollarSign, color: "text-success", bg: "bg-success/10" },
  { label: "Pedidos pagos", value: "48", icon: CreditCard, color: "text-info", bg: "bg-info/10" },
  { label: "Ticket médio", value: "R$ 34,80", icon: TrendingUp, color: "text-primary", bg: "bg-primary/10" },
  { label: "Cancelamentos", value: "R$ 215", icon: AlertTriangle, color: "text-destructive", bg: "bg-destructive/10" },
];

const paymentBreakdown = [
  { method: "Pix", value: 45 },
  { method: "Cartão Crédito", value: 30 },
  { method: "Cartão Débito", value: 5 },
  { method: "Dinheiro", value: 20 },
];

export default function Financeiro() {
  const [period, setPeriod] = useState("7d");
  const [dateRange, setDateRange] = useState<{ from?: Date; to?: Date }>({});
  const [calendarOpen, setCalendarOpen] = useState(false);

  const kpis = defaultKpis;

  return (
    <div className="flex flex-col min-h-screen pb-20 md:pb-0">
      <AdminTopbar title="Financeiro" />

      <div className="flex-1 p-4 md:p-6 space-y-6">
        {/* Period filter */}
        <div className="flex flex-wrap items-center gap-2">
          {periodOptions.map((opt) => (
            opt.key !== "custom" ? (
              <button
                key={opt.key}
                onClick={() => setPeriod(opt.key)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-medium transition-colors",
                  period === opt.key ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-accent"
                )}
              >
                {opt.label}
              </button>
            ) : (
              <Popover key={opt.key} open={calendarOpen} onOpenChange={setCalendarOpen}>
                <PopoverTrigger asChild>
                  <button
                    onClick={() => setPeriod("custom")}
                    className={cn(
                      "px-3 py-1.5 rounded-lg text-xs font-medium transition-colors inline-flex items-center gap-1.5",
                      period === "custom" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-accent"
                    )}
                  >
                    <Calendar className="w-3 h-3" />
                    {dateRange.from && dateRange.to
                      ? `${format(dateRange.from, "dd/MM", { locale: ptBR })} - ${format(dateRange.to, "dd/MM", { locale: ptBR })}`
                      : "Personalizado"}
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <CalendarComponent
                    mode="range"
                    selected={dateRange.from && dateRange.to ? { from: dateRange.from, to: dateRange.to } : undefined}
                    onSelect={(range: any) => {
                      if (range) setDateRange({ from: range.from, to: range.to });
                    }}
                    numberOfMonths={2}
                    className="p-3 pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            )
          ))}
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {kpis.map((kpi) => (
            <div key={kpi.label} className="admin-card p-4">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-2 ${kpi.bg}`}>
                <kpi.icon className={`w-4.5 h-4.5 ${kpi.color}`} />
              </div>
              <p className="text-xl font-bold text-foreground">{kpi.value}</p>
              <p className="text-xs text-muted-foreground">{kpi.label}</p>
            </div>
          ))}
        </div>

        {/* Revenue chart */}
        <div className="admin-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Faturamento diário</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dailyRevenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                <YAxis tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                <Tooltip
                  formatter={(value: number) => [`R$ ${value.toLocaleString("pt-BR")}`, "Faturamento"]}
                  contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: "12px" }}
                />
                <Line type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 4, fill: "hsl(var(--primary))" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Payment breakdown + Orders chart */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="admin-card p-5">
            <h3 className="text-sm font-semibold text-foreground mb-4">Formas de pagamento</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={paymentBreakdown} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis type="number" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                  <YAxis dataKey="method" type="category" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} width={90} />
                  <Tooltip
                    formatter={(value: number) => [`${value}%`, "Percentual"]}
                    contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: "12px" }}
                  />
                  <Bar dataKey="value" fill="hsl(var(--chart-2))" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="admin-card p-5">
            <h3 className="text-sm font-semibold text-foreground mb-4">Pedidos por dia</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dailyRevenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="day" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                  <YAxis tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                  <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: "12px" }} />
                  <Bar dataKey="orders" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
