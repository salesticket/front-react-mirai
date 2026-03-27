import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { mockClients } from "@/data/mockData";
import { Search, UserCheck, User } from "lucide-react";
import { useState } from "react";

export default function Clientes() {
  const [search, setSearch] = useState("");

  const filtered = mockClients.filter(
    (c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-screen pb-20 md:pb-0">
      <AdminTopbar title="Clientes" />

      <div className="flex-1 p-4 md:p-6 space-y-6">
        {/* Summary */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          <div className="admin-card p-4">
            <p className="text-2xl font-bold text-foreground">{mockClients.length}</p>
            <p className="text-xs text-muted-foreground">Total de clientes</p>
          </div>
          <div className="admin-card p-4">
            <p className="text-2xl font-bold text-primary">{mockClients.filter((c) => c.recurring).length}</p>
            <p className="text-xs text-muted-foreground">Recorrentes</p>
          </div>
          <div className="admin-card p-4">
            <p className="text-2xl font-bold text-info">{mockClients.filter((c) => !c.recurring).length}</p>
            <p className="text-xs text-muted-foreground">Novos</p>
          </div>
        </div>

        {/* Search */}
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar cliente..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-input bg-card text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        {/* Table */}
        <div className="admin-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/60">
                  <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground">Cliente</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground hidden md:table-cell">E-mail</th>
                  <th className="text-center py-3 px-4 text-xs font-medium text-muted-foreground">Pedidos</th>
                  <th className="text-right py-3 px-4 text-xs font-medium text-muted-foreground hidden md:table-cell">Total gasto</th>
                  <th className="text-right py-3 px-4 text-xs font-medium text-muted-foreground">Último pedido</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((client) => (
                  <tr key={client.id} className="border-b border-border/40 last:border-0 hover:bg-accent/40 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                          {client.recurring ? (
                            <UserCheck className="w-3.5 h-3.5 text-primary" />
                          ) : (
                            <User className="w-3.5 h-3.5 text-muted-foreground" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{client.name}</p>
                          {client.recurring && (
                            <span className="text-xs text-primary font-medium">Recorrente</span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground hidden md:table-cell">{client.email}</td>
                    <td className="py-3 px-4 text-center font-medium text-foreground">{client.orders}</td>
                    <td className="py-3 px-4 text-right font-medium text-foreground hidden md:table-cell">
                      R$ {client.totalSpent.toFixed(2)}
                    </td>
                    <td className="py-3 px-4 text-right text-muted-foreground">{client.lastOrder}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
