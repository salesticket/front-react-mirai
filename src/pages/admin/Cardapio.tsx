import { useState } from "react";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { mockProducts, mockCategories, type Product, type Category, type ProductOptionGroup, type ProductOption } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { Plus, Search, Edit2, Trash2, Package, FolderOpen, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";

interface OptionGroupForm {
  name: string;
  required: boolean;
  minSelect: number;
  maxSelect: number;
  options: { name: string; price: number }[];
}

const emptyOptionGroup: OptionGroupForm = { name: "", required: false, minSelect: 0, maxSelect: 1, options: [{ name: "", price: 0 }] };

export default function Cardapio() {
  const [search, setSearch] = useState("");
  const [productDialogOpen, setProductDialogOpen] = useState(false);
  const [categoryDialogOpen, setCategoryDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  // Product form state
  const [productName, setProductName] = useState("");
  const [productDesc, setProductDesc] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productDiscount, setProductDiscount] = useState("");
  const [productCategory, setProductCategory] = useState(mockCategories[0]?.id || "");
  const [optionGroups, setOptionGroups] = useState<OptionGroupForm[]>([]);

  // Category form state
  const [catName, setCatName] = useState("");
  const [catOrder, setCatOrder] = useState("");
  const [catActive, setCatActive] = useState(true);

  const filteredProducts = mockProducts.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const resetProductForm = () => {
    setProductName(""); setProductDesc(""); setProductPrice(""); setProductDiscount(""); setProductCategory(mockCategories[0]?.id || ""); setOptionGroups([]);
    setEditingProduct(null);
  };

  const resetCategoryForm = () => {
    setCatName(""); setCatOrder(""); setCatActive(true);
    setEditingCategory(null);
  };

  const openEditProduct = (p: Product) => {
    setEditingProduct(p);
    setProductName(p.name);
    setProductDesc(p.description);
    setProductPrice(p.price.toString());
    setProductDiscount(p.discountPercentage.toString());
    setProductCategory(p.categoryId);
    setOptionGroups(p.optionGroups.map((og) => ({
      name: og.name, required: og.required, minSelect: og.minSelect, maxSelect: og.maxSelect,
      options: og.options.map((o) => ({ name: o.name, price: o.price })),
    })));
    setProductDialogOpen(true);
  };

  const openEditCategory = (c: Category) => {
    setEditingCategory(c);
    setCatName(c.name);
    setCatOrder(c.displayOrder.toString());
    setCatActive(c.isActive);
    setCategoryDialogOpen(true);
  };

  const addOptionGroup = () => setOptionGroups([...optionGroups, { ...emptyOptionGroup, options: [{ name: "", price: 0 }] }]);
  const removeOptionGroup = (idx: number) => setOptionGroups(optionGroups.filter((_, i) => i !== idx));
  const updateOptionGroup = (idx: number, field: keyof OptionGroupForm, value: any) => {
    const updated = [...optionGroups];
    (updated[idx] as any)[field] = value;
    setOptionGroups(updated);
  };
  const addOption = (groupIdx: number) => {
    const updated = [...optionGroups];
    updated[groupIdx].options.push({ name: "", price: 0 });
    setOptionGroups(updated);
  };
  const removeOption = (groupIdx: number, optIdx: number) => {
    const updated = [...optionGroups];
    updated[groupIdx].options = updated[groupIdx].options.filter((_, i) => i !== optIdx);
    setOptionGroups(updated);
  };
  const updateOption = (groupIdx: number, optIdx: number, field: "name" | "price", value: string | number) => {
    const updated = [...optionGroups];
    const opt = { ...updated[groupIdx].options[optIdx] };
    if (field === "name") opt.name = value as string;
    else opt.price = value as number;
    updated[groupIdx].options[optIdx] = opt;
    setOptionGroups(updated);
  };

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
              <Dialog open={productDialogOpen} onOpenChange={(open) => { setProductDialogOpen(open); if (!open) resetProductForm(); }}>
                <DialogTrigger asChild>
                  <Button><Plus className="w-4 h-4 mr-1.5" /> Novo produto</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>{editingProduct ? "Editar produto" : "Novo produto"}</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 mt-2">
                    <div>
                      <Label>Nome do produto</Label>
                      <Input placeholder="Ex: Açaí 500ml" className="mt-1" value={productName} onChange={(e) => setProductName(e.target.value)} />
                    </div>
                    <div>
                      <Label>Descrição</Label>
                      <Input placeholder="Descrição curta do produto" className="mt-1" value={productDesc} onChange={(e) => setProductDesc(e.target.value)} />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label>Preço (R$)</Label>
                        <Input type="number" placeholder="0.00" className="mt-1" value={productPrice} onChange={(e) => setProductPrice(e.target.value)} />
                      </div>
                      <div>
                        <Label>Desconto (%)</Label>
                        <Input type="number" placeholder="0" className="mt-1" value={productDiscount} onChange={(e) => setProductDiscount(e.target.value)} />
                      </div>
                    </div>
                    <div>
                      <Label>Categoria</Label>
                      <select
                        className="mt-1 w-full rounded-lg border border-input bg-card px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                        value={productCategory}
                        onChange={(e) => setProductCategory(e.target.value)}
                      >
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

                    {/* Option Groups */}
                    <div className="border-t border-border pt-4">
                      <div className="flex items-center justify-between mb-3">
                        <Label className="text-base font-semibold">Grupos de opções</Label>
                        <Button type="button" variant="outline" size="sm" onClick={addOptionGroup}>
                          <Plus className="w-3 h-3 mr-1" /> Adicionar grupo
                        </Button>
                      </div>
                      {optionGroups.length === 0 && (
                        <p className="text-sm text-muted-foreground">Nenhum grupo de opções adicionado. Ex: Adicionais, Sabores, Tamanhos.</p>
                      )}
                      {optionGroups.map((group, gi) => (
                        <div key={gi} className="border border-border rounded-lg p-4 mb-3 space-y-3">
                          <div className="flex items-center justify-between">
                            <Input
                              placeholder="Nome do grupo (ex: Adicionais)"
                              value={group.name}
                              onChange={(e) => updateOptionGroup(gi, "name", e.target.value)}
                              className="flex-1 mr-2"
                            />
                            <Button type="button" variant="ghost" size="icon" onClick={() => removeOptionGroup(gi)} className="text-destructive">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                          <div className="flex flex-wrap items-center gap-4">
                            <div className="flex items-center gap-2">
                              <Switch checked={group.required} onCheckedChange={(v) => updateOptionGroup(gi, "required", v)} />
                              <Label className="text-xs">Obrigatório</Label>
                            </div>
                            <div className="flex items-center gap-1">
                              <Label className="text-xs">Mín:</Label>
                              <Input type="number" className="w-16 h-8 text-xs" value={group.minSelect} onChange={(e) => updateOptionGroup(gi, "minSelect", +e.target.value)} />
                            </div>
                            <div className="flex items-center gap-1">
                              <Label className="text-xs">Máx:</Label>
                              <Input type="number" className="w-16 h-8 text-xs" value={group.maxSelect} onChange={(e) => updateOptionGroup(gi, "maxSelect", +e.target.value)} />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Label className="text-xs text-muted-foreground">Opções</Label>
                            {group.options.map((opt, oi) => (
                              <div key={oi} className="flex items-center gap-2">
                                <Input
                                  placeholder="Nome da opção"
                                  value={opt.name}
                                  onChange={(e) => updateOption(gi, oi, "name", e.target.value)}
                                  className="flex-1 h-8 text-sm"
                                />
                                <Input
                                  type="number"
                                  placeholder="R$"
                                  value={opt.price || ""}
                                  onChange={(e) => updateOption(gi, oi, "price", parseFloat(e.target.value) || 0)}
                                  className="w-24 h-8 text-sm"
                                />
                                <Button type="button" variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => removeOption(gi, oi)}>
                                  <Trash2 className="w-3 h-3" />
                                </Button>
                              </div>
                            ))}
                            <Button type="button" variant="ghost" size="sm" onClick={() => addOption(gi)} className="text-xs">
                              <Plus className="w-3 h-3 mr-1" /> Adicionar opção
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <Button className="w-full" onClick={() => { setProductDialogOpen(false); resetProductForm(); }}>
                      {editingProduct ? "Salvar alterações" : "Salvar produto"}
                    </Button>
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
                    <button className="p-1.5 rounded-md hover:bg-accent transition-colors" onClick={() => openEditProduct(product)}>
                      <Edit2 className="w-3.5 h-3.5 text-muted-foreground" />
                    </button>
                  </div>
                  {product.optionGroups.length > 0 && (
                    <p className="text-xs text-info mb-2">{product.optionGroups.length} grupo(s) de opções</p>
                  )}
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-foreground">R$ {product.price.toFixed(2)}</span>
                      {product.discountPercentage > 0 && (
                        <span className="status-badge-success">{product.discountPercentage}% off</span>
                      )}
                    </div>
                    <span className="text-xs text-muted-foreground">{product.categoryName}</span>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="categories" className="space-y-4 mt-4">
            <div className="flex justify-end">
              <Dialog open={categoryDialogOpen} onOpenChange={(open) => { setCategoryDialogOpen(open); if (!open) resetCategoryForm(); }}>
                <DialogTrigger asChild>
                  <Button><Plus className="w-4 h-4 mr-1.5" /> Nova categoria</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-lg">
                  <DialogHeader>
                    <DialogTitle>{editingCategory ? "Editar categoria" : "Nova categoria"}</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 mt-2">
                    <div>
                      <Label>Nome da categoria</Label>
                      <Input placeholder="Ex: Açaí" className="mt-1" value={catName} onChange={(e) => setCatName(e.target.value)} />
                    </div>
                    <div>
                      <Label>Ordem de exibição</Label>
                      <Input type="number" placeholder="1" className="mt-1" value={catOrder} onChange={(e) => setCatOrder(e.target.value)} />
                    </div>
                    <div>
                      <Label>Imagem da categoria</Label>
                      <div className="mt-1 border-2 border-dashed border-border rounded-lg p-6 text-center text-sm text-muted-foreground">
                        Arraste uma imagem ou clique para enviar
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Switch checked={catActive} onCheckedChange={setCatActive} />
                      <Label>Categoria ativa</Label>
                    </div>
                    <Button className="w-full" onClick={() => { setCategoryDialogOpen(false); resetCategoryForm(); }}>
                      {editingCategory ? "Salvar alterações" : "Cadastrar categoria"}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="space-y-2">
              {mockCategories.map((cat) => (
                <div key={cat.id} className="admin-card p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                      {cat.displayOrder}
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-foreground">{cat.name}</h4>
                      <p className="text-xs text-muted-foreground">{cat.productCount} produtos</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={cat.isActive ? "status-badge-success" : "status-badge-neutral"}>
                      {cat.isActive ? "Ativa" : "Inativa"}
                    </span>
                    <button className="p-1.5 rounded-md hover:bg-accent transition-colors" onClick={() => openEditCategory(cat)}>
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
