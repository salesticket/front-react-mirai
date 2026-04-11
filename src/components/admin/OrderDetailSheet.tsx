import { Clock, MapPin, Bike, ShoppingBag, AlertTriangle } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Order } from "@/data/mockData";
import { paymentMethodLabel } from "@/data/mockData";

interface OrderDetailSheetProps {
  order: Order | null;
  open: boolean;
  onClose: () => void;
  accepted: boolean;
  onAccept?: (orderId: string) => void;
}

export function OrderDetailSheet({ order, open, onClose, accepted, onAccept }: OrderDetailSheetProps) {
  if (!order) return null;

  const isAccepted = accepted || order.status !== "new";
  const showValues = isAccepted;

  const statusLabel =
    order.status === "new" && !accepted
      ? "Pendente"
      : order.status === "new" && accepted
      ? "Em preparo"
      : order.status === "preparing"
      ? "Em preparo"
      : order.status === "ready"
      ? "Pronto"
      : order.status === "dispatched"
      ? "Despachado"
      : order.status === "delivered"
      ? "Finalizado"
      : "Cancelado";

  const statusClass =
    order.status === "new" && !accepted
      ? "status-badge-warning"
      : order.status === "canceled"
      ? "status-badge-danger"
      : order.status === "delivered"
      ? "status-badge-success"
      : "status-badge-info";

  return (
    <Sheet open={open} onOpenChange={() => onClose()}>
      <SheetContent className="w-full sm:max-w-md overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="flex items-center justify-between">
            <span>Pedido {order.number}</span>
            <span className={cn("status-badge", statusClass)}>{statusLabel}</span>
          </SheetTitle>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          {/* Alert for non-accepted */}
          {order.status === "new" && !accepted && (
            <div className="p-3 rounded-lg bg-warning/10 border border-warning/20 text-sm text-warning">
              <div className="flex items-center gap-2 mb-1">
                <AlertTriangle className="w-4 h-4" />
                <span className="font-medium">Aceite o pedido para visualizar valores e dados completos do cliente</span>
              </div>
              <p className="text-xs mt-1 opacity-80">Você tem 5 minutos para aceitar.</p>
            </div>
          )}

          {/* Time & Channel */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>há {order.minutesAgo} min</span>
            </div>
            <span className="status-badge-neutral">
              {order.type === "delivery" ? <><Bike className="w-3 h-3" /> Entrega</> : <><ShoppingBag className="w-3 h-3" /> Retirada</>}
            </span>
            <span className="status-badge-neutral capitalize">{order.channel}</span>
          </div>

          {/* Customer (limited before acceptance) */}
          <div>
            <h4 className="text-xs font-medium text-muted-foreground mb-1">Cliente</h4>
            <p className="text-sm font-medium text-foreground">{order.customerName}</p>
            {isAccepted && order.customerPhone && (
              <p className="text-xs text-muted-foreground">{order.customerPhone}</p>
            )}
            <span className={order.isRecurring ? "status-badge-info mt-1" : "status-badge-neutral mt-1"}>
              {order.isRecurring ? "Cliente recorrente" : "Novo cliente"}
            </span>
          </div>

          {/* Delivery zone */}
          {order.type === "delivery" && order.deliveryZoneName && isAccepted && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Zona de entrega:</span>
              <span className="status-badge-neutral text-xs">{order.deliveryZoneName}</span>
            </div>
          )}

          {/* Address (only after acceptance for delivery) */}
          {order.address && isAccepted && (
            <div>
              <h4 className="text-xs font-medium text-muted-foreground mb-1 flex items-center gap-1">
                <MapPin className="w-3 h-3" /> Endereço
              </h4>
              <p className="text-sm text-foreground">{order.address.street}, {order.address.number}</p>
              <p className="text-sm text-muted-foreground">
                {order.address.neighborhood} · CEP {order.address.cep}
              </p>
              {order.address.complement && <p className="text-xs text-muted-foreground">{order.address.complement}</p>}
              {order.address.reference && <p className="text-xs text-muted-foreground mt-0.5">Ref: {order.address.reference}</p>}
            </div>
          )}

          {/* Items */}
          <div>
            <h4 className="text-xs font-medium text-muted-foreground mb-2">Itens</h4>
            <div className="space-y-2">
              {order.items.map((item) => (
                <div key={item.id}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-foreground">{item.quantity}× {item.productName}</span>
                    {showValues && (
                      <span className="text-foreground font-medium">
                        R$ {(item.unitPrice * item.quantity).toFixed(2)}
                      </span>
                    )}
                  </div>
                  {item.options.length > 0 && (
                    <div className="ml-4 text-xs text-muted-foreground">
                      {item.options.map((opt, i) => (
                        <span key={i}>+ {opt.name}{showValues ? ` (R$ ${opt.price.toFixed(2)})` : ""}{i < item.options.length - 1 ? ", " : ""}</span>
                      ))}
                    </div>
                  )}
                  {item.discount > 0 && showValues && (
                    <p className="ml-4 text-xs text-success">-{item.discount}% desconto</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Notes */}
          {order.notes && (
            <div>
              <h4 className="text-xs font-medium text-muted-foreground mb-1">Observações</h4>
              <p className="text-sm text-foreground bg-muted/50 rounded-lg p-2">{order.notes}</p>
            </div>
          )}

          {/* Payment & totals (only after acceptance) */}
          {showValues && (
            <div>
              <h4 className="text-xs font-medium text-muted-foreground mb-2">Pagamento</h4>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm font-medium text-foreground">{paymentMethodLabel(order.payment.method)}</span>
                <span className={order.payment.status === "approved" ? "status-badge-success" : "status-badge-warning"}>
                  {order.payment.status === "approved" ? "Pago" : "Cobrar do cliente"}
                </span>
              </div>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span className="text-foreground">R$ {order.subtotal.toFixed(2)}</span></div>
                {order.deliveryFee > 0 && (
                  <div className="flex justify-between"><span className="text-muted-foreground">Taxa de entrega</span><span className="text-foreground">R$ {order.deliveryFee.toFixed(2)}</span></div>
                )}
                <div className="flex justify-between font-bold pt-1 border-t border-border">
                  <span className="text-foreground">Total</span>
                  <span className="text-foreground text-lg">R$ {order.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="pt-4 border-t border-border space-y-2">
            {order.status === "new" && !accepted && onAccept && (
              <Button className="w-full" onClick={() => onAccept(order.id)}>Aceitar pedido</Button>
            )}
            {(order.status === "preparing" || accepted) && order.status !== "delivered" && order.status !== "canceled" && (
              <Button className="w-full">
                {order.type === "delivery" ? "Despachar pedido" : "Pedido entregue"}
              </Button>
            )}
            {order.status !== "delivered" && order.status !== "canceled" && (
              <Button variant="outline" className="w-full text-destructive border-destructive/30 hover:bg-destructive/10">
                Cancelar pedido
              </Button>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
