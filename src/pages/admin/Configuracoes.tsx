import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { useRole } from "@/contexts/RoleContext";
import { Store, Clock, Bell, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

const settingSections = [
  {
    title: "Informações do restaurante",
    icon: Store,
    fields: [
      { label: "Nome do estabelecimento", placeholder: "Açaí da Vila", type: "text" },
      { label: "Slug", placeholder: "acai-da-vila", type: "text" },
      { label: "Telefone", placeholder: "(11) 99999-9999", type: "text" },
      { label: "Endereço", placeholder: "Rua das Flores, 245", type: "text" },
    ],
  },
  {
    title: "Horário de funcionamento",
    icon: Clock,
    fields: [
      { label: "Abre às", placeholder: "10:00", type: "time" },
      { label: "Fecha às", placeholder: "22:00", type: "time" },
    ],
  },
];

export default function Configuracoes() {
  const { role } = useRole();

  return (
    <div className="flex flex-col min-h-screen pb-20 md:pb-0">
      <AdminTopbar title="Configurações" />

      <div className="flex-1 p-4 md:p-6 space-y-6 max-w-3xl">
        {settingSections.map((section) => (
          <div key={section.title} className="admin-card p-5">
            <div className="flex items-center gap-2 mb-4">
              <section.icon className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">{section.title}</h3>
            </div>
            <div className="space-y-4">
              {section.fields.map((field) => (
                <div key={field.label}>
                  <Label className="text-xs text-muted-foreground">{field.label}</Label>
                  <Input type={field.type} placeholder={field.placeholder} className="mt-1" />
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Notifications */}
        <div className="admin-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-4 h-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">Notificações</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-foreground">Novos pedidos</p>
                <p className="text-xs text-muted-foreground">Notificar ao receber novo pedido</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-foreground">Cancelamentos</p>
                <p className="text-xs text-muted-foreground">Alertar quando pedido é cancelado</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-foreground">Relatórios diários</p>
                <p className="text-xs text-muted-foreground">Enviar resumo do dia por e-mail</p>
              </div>
              <Switch />
            </div>
          </div>
        </div>

        {/* Super admin only */}
        {role === "ADMIN" && (
          <div className="admin-card p-5 border-primary/20">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Administração da plataforma</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-foreground">Modo de manutenção</p>
                  <p className="text-xs text-muted-foreground">Desabilitar acesso público temporariamente</p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-foreground">Cadastro de novos restaurantes</p>
                  <p className="text-xs text-muted-foreground">Permitir novos cadastros na plataforma</p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </div>
        )}

        <Button className="w-full md:w-auto">Salvar alterações</Button>
      </div>
    </div>
  );
}
