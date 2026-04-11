import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { RoleProvider } from "@/contexts/RoleContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/admin/ProtectedRoute";
import Index from "./pages/Index.tsx";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound.tsx";
import { AdminLayout } from "./components/admin/AdminLayout";
import { PainelLayout } from "./components/admin/PainelLayout";
import SuperAdminDashboard from "./pages/admin/SuperAdminDashboard";
import RestaurantDashboard from "./pages/admin/RestaurantDashboard";
import Pedidos from "./pages/admin/Pedidos";
import Cardapio from "./pages/admin/Cardapio";
import Financeiro from "./pages/admin/Financeiro";
import Delivery from "./pages/admin/Delivery";
import Restaurantes from "./pages/admin/Restaurantes";
import Clientes from "./pages/admin/Clientes";
import Configuracoes from "./pages/admin/Configuracoes";

const queryClient = new QueryClient();

const App = () => (
  <ThemeProvider>
    <AuthProvider>
      <RoleProvider>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/login" element={<Login />} />

                {/* Super Admin routes */}
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute allowedRoles={["ADMIN"]}>
                      <AdminLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route index element={<SuperAdminDashboard />} />
                  <Route path="pedidos" element={<Pedidos />} />
                  <Route path="financeiro" element={<Financeiro />} />
                  <Route path="restaurantes" element={<Restaurantes />} />
                  <Route path="clientes" element={<Clientes />} />
                  <Route path="configuracoes" element={<Configuracoes />} />
                </Route>

                {/* Restaurant operator routes */}
                <Route
                  path="/painel/:slug"
                  element={
                    <ProtectedRoute allowedRoles={["ADMIN", "SELLER", "MANAGER"]}>
                      <PainelLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route index element={<RestaurantDashboard />} />
                  <Route path="pedidos" element={<Pedidos />} />
                  <Route path="cardapio" element={<Cardapio />} />
                  <Route path="delivery" element={<Delivery />} />
                  <Route path="financeiro" element={<Financeiro />} />
                  <Route path="configuracoes" element={<Configuracoes />} />
                </Route>

                {/* Legacy /painel redirect */}
                <Route path="/painel" element={<Navigate to="/painel/acai-da-vila" replace />} />

                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </TooltipProvider>
        </QueryClientProvider>
      </RoleProvider>
    </AuthProvider>
  </ThemeProvider>
);

export default App;
