import { useState } from "react";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { mockRestaurants, type Restaurant } from "@/data/mockData";
import { Plus, Edit2, Store, Star, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export default function Restaurantes() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Restaurant | null>(null);

  // Form state
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [deliveryFee, setDeliveryFee] = useState("");
  const [deliveryTime, setDeliveryTime] = useState("");
  const [openTime, setOpenTime] = useState("");
  const [closeTime, setCloseTime] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [isOpen, setIsOpen] = useState(true);
  const [street, setStreet] = useState("");
  const [addrNumber, setAddrNumber] = useState("");
  const [neighborhood, setNeighborhood] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [cep, setCep] = useState("");

  const resetForm = () => {
    setName(""); setSlug(""); setDeliveryFee(""); setDeliveryTime("");
    setOpenTime(""); setCloseTime(""); setIsActive(true); setIsOpen(true);
    setStreet(""); setAddrNumber(""); setNeighborhood(""); setCity(""); setState(""); setCep("");
    setEditing(null);
  };

  const openEdit = (r: Restaurant) => {
    setEditing(r);
    setName(r.name); setSlug(r.slug); setDeliveryFee(r.deliveryFee.toString());
    setDeliveryTime(r.deliveryTime); setOpenTime(r.openingTime); setCloseTime(r.closingTime);
    setIsActive(r.isActive); setIsOpen(r.isOpen);
    setStreet(r.address.street); setAddrNumber(r.address.number); setNeighborhood(r.address.neighborhood);
    setCity(r.address.city); setState(r.address.state); setCep(r.address.cep);
    setDialogOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen pb-20 md:pb-0">
      <AdminTopbar title="Restaurantes" />

      <div className="flex-1 p-4 md:p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Todos os restaurantes</h2>
            <p className="text-sm text-muted-foreground">{mockRestaurants.length} restaurantes cadastrados</p>
          </div>
          <Dialog open={dialogOpen} onOpenChange={(open) => { setDialogOpen(open); if (!open) resetForm(); }}>
            <DialogTrigger asChild>
              <Button><Plus className="w-4 h-4 mr-1.5" /> Novo restaurante</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editing ? "Editar restaurante" : "Cadastrar restaurante"}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-2">
                <div><Label>Nome do restaurante</Label><Input placeholder="Ex: Açaí Tropical" className="mt-1" value={name} onChange={(e) => setName(e.target.value)} /></div>
                <div><Label>Slug</Label><Input placeholder="acai-tropical" className="mt-1" value={slug} onChange={(e) => setSlug(e.target.value)} /></div>
                <div className="grid grid-cols-2 gap-3">
                  <div><Label>Taxa de entrega (R$)</Label><Input type="number" placeholder="0.00" className="mt-1" value={deliveryFee} onChange={(e) => setDeliveryFee(e.target.value)} /></div>
                  <div><Label>Tempo de entrega</Label><Input placeholder="25-35 min" className="mt-1" value={deliveryTime} onChange={(e) => setDeliveryTime(e.target.value)} /></div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div><Label>Abre às</Label><Input type="time" className="mt-1" value={openTime} onChange={(e) => setOpenTime(e.target.value)} /></div>
                  <div><Label>Fecha às</Label><Input type="time" className="mt-1" value={closeTime} onChange={(e) => setCloseTime(e.target.value)} /></div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2"><Switch checked={isActive} onCheckedChange={setIsActive} /><Label className="text-sm">Ativo</Label></div>
                  <div className="flex items-center gap-2"><Switch checked={isOpen} onCheckedChange={setIsOpen} /><Label className="text-sm">Aberto</Label></div>
                </div>
                <div className="border-t border-border pt-3">
                  <Label className="text-sm font-semibold flex items-center gap-1"><MapPin className="w-3 h-3" /> Endereço</Label>
                  <div className="grid grid-cols-3 gap-3 mt-2">
                    <div className="col-span-2"><Label className="text-xs">Rua</Label><Input className="mt-1" value={street} onChange={(e) => setStreet(e.target.value)} /></div>
                    <div><Label className="text-xs">Número</Label><Input className="mt-1" value={addrNumber} onChange={(e) => setAddrNumber(e.target.value)} /></div>
                  </div>
                  <div className="grid grid-cols-3 gap-3 mt-2">
                    <div><Label className="text-xs">Bairro</Label><Input className="mt-1" value={neighborhood} onChange={(e) => setNeighborhood(e.target.value)} /></div>
                    <div><Label className="text-xs">Cidade</Label><Input className="mt-1" value={city} onChange={(e) => setCity(e.target.value)} /></div>
                    <div><Label className="text-xs">Estado</Label><Input className="mt-1" value={state} onChange={(e) => setState(e.target.value)} /></div>
                  </div>
                  <div className="mt-2"><Label className="text-xs">CEP</Label><Input className="mt-1 w-40" value={cep} onChange={(e) => setCep(e.target.value)} /></div>
                </div>
                <div><Label>Imagem do restaurante</Label>
                  <div className="mt-1 border-2 border-dashed border-border rounded-lg p-6 text-center text-sm text-muted-foreground">
                    Arraste uma imagem ou clique para enviar
                  </div>
                </div>
                <Button className="w-full" onClick={() => { setDialogOpen(false); resetForm(); }}>
                  {editing ? "Salvar alterações" : "Cadastrar"}
                </Button>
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
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className={r.isOpen ? "status-badge-success" : "status-badge-neutral"}>
                        {r.isOpen ? "Aberto" : "Fechado"}
                      </span>
                      {!r.isActive && <span className="status-badge-danger">Inativo</span>}
                    </div>
                  </div>
                </div>
                <button className="p-1.5 rounded-md hover:bg-accent transition-colors" onClick={() => openEdit(r)}>
                  <Edit2 className="w-3.5 h-3.5 text-muted-foreground" />
                </button>
              </div>
              <p className="text-xs text-muted-foreground mb-3">/{r.slug}</p>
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
