import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { RoleProvider } from "@/contexts/RoleContext";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import { AdminLayout } from "./components/admin/AdminLayout";
import { PainelLayout } from "./components/admin/PainelLayout";
import AdminDashboard from "./pages/admin/Dashboard";
import Pedidos from "./pages/admin/Pedidos";
import Cardapio from "./pages/admin/Cardapio";
import Financeiro from "./pages/admin/Financeiro";
import Restaurantes from "./pages/admin/Restaurantes";
import Clientes from "./pages/admin/Clientes";
import Configuracoes from "./pages/admin/Configuracoes";

const queryClient = new QueryClient();

const App = () => (
  <ThemeProvider>
    <RoleProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              {/* Super Admin routes */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminDashboard />} />
                <Route path="pedidos" element={<Pedidos />} />
                <Route path="cardapio" element={<Cardapio />} />
                <Route path="financeiro" element={<Financeiro />} />
                <Route path="restaurantes" element={<Restaurantes />} />
                <Route path="clientes" element={<Clientes />} />
                <Route path="configuracoes" element={<Configuracoes />} />
              </Route>
              {/* Restaurant operator routes */}
              <Route path="/painel" element={<PainelLayout />}>
                <Route index element={<AdminDashboard />} />
                <Route path="pedidos" element={<Pedidos />} />
                <Route path="cardapio" element={<Cardapio />} />
                <Route path="financeiro" element={<Financeiro />} />
                <Route path="configuracoes" element={<Configuracoes />} />
              </Route>
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </RoleProvider>
  </ThemeProvider>
);

export default App;
