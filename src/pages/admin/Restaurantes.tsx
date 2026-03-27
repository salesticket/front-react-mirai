import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { mockRestaurants } from "@/data/mockData";
import { Plus, Edit2, Store, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

export default function Restaurantes() {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen pb-20 md:pb-0">
      <AdminTopbar title="Restaurantes" />

      <div className="flex-1 p-4 md:p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Todos os restaurantes</h2>
            <p className="text-sm text-muted-foreground">{mockRestaurants.length} restaurantes cadastrados</p>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button><Plus className="w-4 h-4 mr-1.5" /> Novo restaurante</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Cadastrar restaurante</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-2">
                <div><Label>Nome do restaurante</Label><Input placeholder="Ex: Açaí Tropical" className="mt-1" /></div>
                <div className="grid grid-cols-2 gap-3">
                  <div><Label>Taxa de entrega (R$)</Label><Input type="number" placeholder="0.00" className="mt-1" /></div>
                  <div><Label>Tempo de entrega</Label><Input placeholder="25-35 min" className="mt-1" /></div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div><Label>Abre às</Label><Input type="time" className="mt-1" /></div>
                  <div><Label>Fecha às</Label><Input type="time" className="mt-1" /></div>
                </div>
                <div><Label>Imagem do restaurante</Label>
                  <div className="mt-1 border-2 border-dashed border-border rounded-lg p-6 text-center text-sm text-muted-foreground">
                    Arraste uma imagem ou clique para enviar
                  </div>
                </div>
                <Button className="w-full" onClick={() => setDialogOpen(false)}>Cadastrar</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockRestaurants.map((r) => (
            <div key={r.id} className="admin-card-elevated p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Store className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">{r.name}</h3>
                    <span className={r.status === "open" ? "status-badge-success" : "status-badge-neutral"}>
                      {r.status === "open" ? "Aberto" : "Fechado"}
                    </span>
                  </div>
                </div>
                <button className="p-1.5 rounded-md hover:bg-accent transition-colors">
                  <Edit2 className="w-3.5 h-3.5 text-muted-foreground" />
                </button>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div>
                  <p className="text-lg font-bold text-foreground">{r.orders}</p>
                  <p className="text-xs text-muted-foreground">Pedidos</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-foreground">R$ {(r.revenue / 1000).toFixed(1)}k</p>
                  <p className="text-xs text-muted-foreground">Faturamento</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-foreground flex items-center justify-center gap-1">
                    <Star className="w-3.5 h-3.5 text-warning fill-warning" /> {r.rating}
                  </p>
                  <p className="text-xs text-muted-foreground">Avaliação</p>
                </div>
              </div>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/60 text-xs text-muted-foreground">
                <span>Entrega: R$ {r.deliveryFee.toFixed(2)}</span>
                <span>{r.deliveryTime}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
