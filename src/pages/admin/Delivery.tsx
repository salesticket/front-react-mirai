import { useState } from "react";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription,
} from "@/components/ui/dialog";
import {
  MapPin, Plus, Pencil, Truck, DollarSign, Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { DeliveryZone } from "@/data/mockData";

const initialZones: DeliveryZone[] = [
  { id: "dz1", name: "Centro", deliveryFee: 5.99, deliveryTimeMin: 20, deliveryTimeMax: 30, isActive: true, restaurantId: "r1", createdAt: "2024-01-01", updatedAt: "2024-01-01" },
  { id: "dz2", name: "Zona Norte", deliveryFee: 8.99, deliveryTimeMin: 30, deliveryTimeMax: 45, isActive: true, restaurantId: "r1", createdAt: "2024-01-01", updatedAt: "2024-01-01" },
  { id: "dz3", name: "Zona Sul", deliveryFee: 7.99, deliveryTimeMin: 25, deliveryTimeMax: 40, isActive: true, restaurantId: "r1", createdAt: "2024-01-01", updatedAt: "2024-01-01" },
  { id: "dz4", name: "Zona Leste", deliveryFee: 10.99, deliveryTimeMin: 40, deliveryTimeMax: 60, isActive: false, restaurantId: "r1", createdAt: "2024-01-01", updatedAt: "2024-01-01" },
];

interface ZoneFormData {
  name: string;
  deliveryFee: string;
  deliveryTimeMin: string;
  deliveryTimeMax: string;
  isActive: boolean;
}

const emptyForm: ZoneFormData = { name: "", deliveryFee: "", deliveryTimeMin: "", deliveryTimeMax: "", isActive: true };

export default function Delivery() {
  const [zones, setZones] = useState<DeliveryZone[]>(initialZones);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingZone, setEditingZone] = useState<DeliveryZone | null>(null);
  const [form, setForm] = useState<ZoneFormData>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof ZoneFormData, string>>>({});

  const openCreate = () => {
    setEditingZone(null);
    setForm(emptyForm);
    setErrors({});
    setDialogOpen(true);
  };

  const openEdit = (zone: DeliveryZone) => {
    setEditingZone(zone);
    setForm({
      name: zone.name,
      deliveryFee: zone.deliveryFee.toString(),
      deliveryTimeMin: zone.deliveryTimeMin?.toString() ?? "",
      deliveryTimeMax: zone.deliveryTimeMax?.toString() ?? "",
      isActive: zone.isActive,
    });
    setErrors({});
    setDialogOpen(true);
  };

  const validate = (): boolean => {
    const e: Partial<Record<keyof ZoneFormData, string>> = {};
    if (!form.name.trim()) e.name = "Nome é obrigatório";
    const fee = parseFloat(form.deliveryFee);
    if (isNaN(fee) || fee < 0) e.deliveryFee = "Taxa deve ser >= 0";
    // Check duplicate name
    const duplicate = zones.find(
      (z) => z.name.toLowerCase() === form.name.trim().toLowerCase() && z.id !== editingZone?.id
    );
    if (duplicate) e.name = "Já existe uma zona com este nome";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    const now = new Date().toISOString();
    if (editingZone) {
      setZones((prev) =>
        prev.map((z) =>
          z.id === editingZone.id
            ? {
                ...z,
                name: form.name.trim(),
                deliveryFee: parseFloat(form.deliveryFee),
                deliveryTimeMin: form.deliveryTimeMin ? parseInt(form.deliveryTimeMin) : undefined,
                deliveryTimeMax: form.deliveryTimeMax ? parseInt(form.deliveryTimeMax) : undefined,
                isActive: form.isActive,
                updatedAt: now,
              }
            : z
        )
      );
    } else {
      const newZone: DeliveryZone = {
        id: `dz${Date.now()}`,
        name: form.name.trim(),
        deliveryFee: parseFloat(form.deliveryFee),
        deliveryTimeMin: form.deliveryTimeMin ? parseInt(form.deliveryTimeMin) : undefined,
        deliveryTimeMax: form.deliveryTimeMax ? parseInt(form.deliveryTimeMax) : undefined,
        isActive: form.isActive,
        restaurantId: "r1",
        createdAt: now,
        updatedAt: now,
      };
      setZones((prev) => [...prev, newZone]);
    }
    setDialogOpen(false);
  };

  const toggleActive = (id: string) => {
    setZones((prev) => prev.map((z) => (z.id === id ? { ...z, isActive: !z.isActive } : z)));
  };

  const activeCount = zones.filter((z) => z.isActive).length;

  return (
    <div className="flex flex-col min-h-screen pb-20 md:pb-0">
      <AdminTopbar title="Zonas de Entrega" />

      <div className="flex-1 p-4 md:p-6 max-w-5xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <div>
            <h2 className="text-xl md:text-2xl font-semibold text-foreground">Zonas de Entrega</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Gerencie as regiões de entrega e taxas do seu restaurante
            </p>
          </div>
          <Button onClick={openCreate} className="gap-2">
            <Plus className="w-4 h-4" /> Nova zona
          </Button>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
          <div className="admin-card p-4">
            <div className="flex items-center gap-2 mb-1">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="text-xs text-muted-foreground">Total de zonas</span>
            </div>
            <p className="text-2xl font-bold text-foreground">{zones.length}</p>
          </div>
          <div className="admin-card p-4">
            <div className="flex items-center gap-2 mb-1">
              <Truck className="w-4 h-4 text-success" />
              <span className="text-xs text-muted-foreground">Ativas</span>
            </div>
            <p className="text-2xl font-bold text-foreground">{activeCount}</p>
          </div>
          <div className="admin-card p-4 col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-1">
              <DollarSign className="w-4 h-4 text-info" />
              <span className="text-xs text-muted-foreground">Taxa média</span>
            </div>
            <p className="text-2xl font-bold text-foreground">
              R$ {activeCount > 0 ? (zones.filter((z) => z.isActive).reduce((s, z) => s + z.deliveryFee, 0) / activeCount).toFixed(2) : "0.00"}
            </p>
          </div>
        </div>

        {/* Zone list */}
        <div className="space-y-3">
          {zones.length === 0 && (
            <div className="admin-card p-12 text-center">
              <MapPin className="w-10 h-10 mx-auto mb-3 text-muted-foreground/40" />
              <p className="text-sm text-muted-foreground">Nenhuma zona de entrega cadastrada</p>
              <Button variant="outline" className="mt-4 gap-2" onClick={openCreate}>
                <Plus className="w-4 h-4" /> Criar primeira zona
              </Button>
            </div>
          )}
          {zones.map((zone) => (
            <div
              key={zone.id}
              className={cn(
                "admin-card p-4 flex flex-col sm:flex-row sm:items-center gap-4 transition-opacity",
                !zone.isActive && "opacity-60"
              )}
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0", zone.isActive ? "bg-primary/10" : "bg-muted")}>
                  <MapPin className={cn("w-5 h-5", zone.isActive ? "text-primary" : "text-muted-foreground")} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-foreground">{zone.name}</span>
                    <Badge variant={zone.isActive ? "default" : "secondary"} className="text-[10px] px-1.5 py-0">
                      {zone.isActive ? "Ativa" : "Inativa"}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 mt-0.5">
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <DollarSign className="w-3 h-3" /> R$ {zone.deliveryFee.toFixed(2)}
                    </span>
                    {(zone.deliveryTimeMin || zone.deliveryTimeMax) && (
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {zone.deliveryTimeMin && zone.deliveryTimeMax
                          ? `${zone.deliveryTimeMin}–${zone.deliveryTimeMax} min`
                          : zone.deliveryTimeMin
                          ? `${zone.deliveryTimeMin}+ min`
                          : `até ${zone.deliveryTimeMax} min`}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Switch checked={zone.isActive} onCheckedChange={() => toggleActive(zone.id)} />
                <Button variant="outline" size="sm" className="gap-1.5" onClick={() => openEdit(zone)}>
                  <Pencil className="w-3.5 h-3.5" /> Editar
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{editingZone ? "Editar zona de entrega" : "Nova zona de entrega"}</DialogTitle>
            <DialogDescription>
              {editingZone ? "Atualize os dados da zona de entrega" : "Configure uma nova região de entrega para seu restaurante"}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="zone-name">Nome da zona *</Label>
              <Input
                id="zone-name"
                placeholder="Ex: Centro, Zona Norte"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              />
              {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="zone-fee">Taxa de entrega (R$) *</Label>
              <Input
                id="zone-fee"
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={form.deliveryFee}
                onChange={(e) => setForm((f) => ({ ...f, deliveryFee: e.target.value }))}
              />
              {errors.deliveryFee && <p className="text-xs text-destructive">{errors.deliveryFee}</p>}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="zone-time-min">Tempo mín. (min)</Label>
                <Input
                  id="zone-time-min"
                  type="number"
                  min="0"
                  placeholder="20"
                  value={form.deliveryTimeMin}
                  onChange={(e) => setForm((f) => ({ ...f, deliveryTimeMin: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="zone-time-max">Tempo máx. (min)</Label>
                <Input
                  id="zone-time-max"
                  type="number"
                  min="0"
                  placeholder="40"
                  value={form.deliveryTimeMax}
                  onChange={(e) => setForm((f) => ({ ...f, deliveryTimeMax: e.target.value }))}
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <Label htmlFor="zone-active">Zona ativa</Label>
              <Switch
                id="zone-active"
                checked={form.isActive}
                onCheckedChange={(checked) => setForm((f) => ({ ...f, isActive: checked }))}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancelar</Button>
            <Button onClick={handleSave}>{editingZone ? "Salvar alterações" : "Criar zona"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
