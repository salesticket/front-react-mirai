import { useState } from "react";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { mockProducts, mockCategories } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { Plus, Search, Edit2, ToggleLeft, ToggleRight, Package, FolderOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Cardapio() {
  const [search, setSearch] = useState("");
  const [productDialogOpen, setProductDialogOpen] = useState(false);

  const filteredProducts = mockProducts.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-screen pb-20 md:pb-0">
      <AdminTopbar title="Cardápio" />

      <div className="flex-1 p-4 md:p-6 space-y-6">
        <Tabs defaultValue="products">
          <TabsList className="bg-secondary">
            <TabsTrigger value="products" className="data-[state=active]:bg-card">
              <Package className="w-4 h-4 mr-1.5" /> Produtos
            </TabsTrigger>
            <TabsTrigger value="categories" className="data-[state=active]:bg-card">
              <FolderOpen className="w-4 h-4 mr-1.5" /> Categorias
            </TabsTrigger>
          </TabsList>

          <TabsContent value="products" className="space-y-4 mt-4">
            <div className="flex flex-col md:flex-row gap-3 justify-between">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar produto..."
                  className="w-full pl-9 pr-3 py-2 rounded-lg border border-input bg-card text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <Dialog open={productDialogOpen} onOpenChange={setProductDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="w-4 h-4 mr-1.5" /> Novo produto
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-lg">
                  <DialogHeader>
                    <DialogTitle>Novo produto</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 mt-2">
                    <div>
                      <Label>Nome do produto</Label>
                      <Input placeholder="Ex: Açaí 500ml" className="mt-1" />
                    </div>
                    <div>
                      <Label>Descrição</Label>
                      <Input placeholder="Descrição curta do produto" className="mt-1" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label>Preço (R$)</Label>
                        <Input type="number" placeholder="0.00" className="mt-1" />
                      </div>
                      <div>
                        <Label>Desconto (%)</Label>
                        <Input type="number" placeholder="0" className="mt-1" />
                      </div>
                    </div>
                    <div>
                      <Label>Categoria</Label>
                      <select className="mt-1 w-full rounded-lg border border-input bg-card px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring">
                        {mockCategories.map((c) => (
                          <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <Label>Imagem do produto</Label>
                      <div className="mt-1 border-2 border-dashed border-border rounded-lg p-6 text-center text-sm text-muted-foreground">
                        Arraste uma imagem ou clique para enviar
                      </div>
                    </div>
                    <Button className="w-full" onClick={() => setProductDialogOpen(false)}>Salvar produto</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {/* Product grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredProducts.map((product) => (
                <div key={product.id} className="admin-card p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="text-sm font-semibold text-foreground">{product.name}</h4>
                      <p className="text-xs text-muted-foreground">{product.description}</p>
                    </div>
                    <button className="p-1.5 rounded-md hover:bg-accent transition-colors">
                      <Edit2 className="w-3.5 h-3.5 text-muted-foreground" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-foreground">R$ {product.price.toFixed(2)}</span>
                      {product.discount > 0 && (
                        <span className="status-badge-success">{product.discount}% off</span>
                      )}
                    </div>
                    <span className="text-xs text-muted-foreground">{product.category}</span>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="categories" className="space-y-4 mt-4">
            <div className="flex justify-end">
              <Button>
                <Plus className="w-4 h-4 mr-1.5" /> Nova categoria
              </Button>
            </div>

            <div className="space-y-2">
              {mockCategories.map((cat) => (
                <div key={cat.id} className="admin-card p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                      {cat.order}
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-foreground">{cat.name}</h4>
                      <p className="text-xs text-muted-foreground">{cat.productCount} produtos</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={cat.active ? "status-badge-success" : "status-badge-neutral"}>
                      {cat.active ? "Ativa" : "Inativa"}
                    </span>
                    <button className="p-1.5 rounded-md hover:bg-accent transition-colors">
                      <Edit2 className="w-3.5 h-3.5 text-muted-foreground" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
