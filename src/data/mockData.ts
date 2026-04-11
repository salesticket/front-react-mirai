// ===== Real schema-aligned types =====

export type UserRole = "ADMIN" | "SELLER" | "MANAGER" | "CUSTOMER";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  createdAt: string;
}

export interface RestaurantAddress {
  street: string;
  number: string;
  neighborhood: string;
  city: string;
  state: string;
  cep: string;
  complement?: string;
  reference?: string;
  latitude?: number;
  longitude?: number;
}

export interface Restaurant {
  id: string;
  name: string;
  slug: string;
  imageUrl: string;
  ownerId: string;
  isActive: boolean;
  isOpen: boolean;
  deliveryFee: number;
  deliveryTime: string;
  openingTime: string;
  closingTime: string;
  address: RestaurantAddress;
  orders: number;
  revenue: number;
  rating: number;
}

export interface ProductOption {
  id: string;
  name: string;
  price: number;
}

export interface ProductOptionGroup {
  id: string;
  name: string;
  required: boolean;
  minSelect: number;
  maxSelect: number;
  options: ProductOption[];
}

export interface Product {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  price: number;
  discountPercentage: number;
  categoryId: string;
  categoryName: string;
  restaurantId: string;
  isActive: boolean;
  optionGroups: ProductOptionGroup[];
  sales: number;
}

export interface Category {
  id: string;
  name: string;
  imageUrl: string;
  displayOrder: number;
  isActive: boolean;
  restaurantId: string;
  productCount: number;
}

export interface OrderProductOption {
  name: string;
  price: number;
}

export interface OrderProduct {
  id: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  options: OrderProductOption[];
}

export interface Payment {
  id: string;
  provider: "stripe" | "mercadopago" | "manual";
  method: "pix" | "credit_card" | "debit_card" | "cash";
  status: "pending" | "approved" | "rejected" | "refunded";
  amount: number;
}

export interface OrderAddress {
  street: string;
  number: string;
  neighborhood: string;
  city: string;
  cep: string;
  complement?: string;
  reference?: string;
}

export interface DeliveryZone {
  id: string;
  name: string;
  deliveryFee: number;
  deliveryTimeMin?: number;
  deliveryTimeMax?: number;
  isActive: boolean;
  restaurantId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Order {
  id: string;
  number: string;
  customerId: string;
  customerName: string;
  customerPhone?: string;
  isRecurring: boolean;
  channel: "app" | "web" | "whatsapp";
  type: "delivery" | "pickup";
  status: "new" | "preparing" | "ready" | "dispatched" | "delivered" | "canceled";
  items: OrderProduct[];
  subtotal: number;
  deliveryFee: number;
  deliveryZoneName?: string;
  total: number;
  payment: Payment;
  notes?: string;
  address?: OrderAddress;
  createdAt: string;
  acceptedAt?: string;
  preparingAt?: string;
  deliveredAt?: string;
  minutesAgo: number;
  restaurantId: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone?: string;
  orders: number;
  totalSpent: number;
  lastOrder: string;
  recurring: boolean;
  createdAt: string;
}

// ===== Mock Data =====

export const mockOrders: Order[] = [
  {
    id: "1",
    number: "#5093",
    customerId: "u1",
    customerName: "Maria Silva",
    customerPhone: "(11) 99999-1234",
    isRecurring: true,
    channel: "app",
    type: "delivery",
    status: "new",
    items: [
      { id: "op1", productName: "Açaí 500ml", quantity: 1, unitPrice: 25.9, discount: 0, options: [{ name: "Granola extra", price: 4.9 }] },
      { id: "op2", productName: "Granola extra", quantity: 1, unitPrice: 4.9, discount: 0, options: [] },
    ],
    subtotal: 30.8,
    deliveryFee: 5.99,
    total: 36.79,
    payment: { id: "pay1", provider: "mercadopago", method: "pix", status: "approved", amount: 36.79 },
    notes: "Sem leite condensado",
    createdAt: "2024-01-15T14:30:00",
    minutesAgo: 3,
    restaurantId: "r1",
    deliveryZoneName: "Centro",
    address: { street: "Rua das Flores", number: "245", neighborhood: "Centro", city: "São Paulo", cep: "01001-000", reference: "Próximo à padaria" },
  },
  {
    id: "2",
    number: "#5094",
    customerId: "u2",
    customerName: "João Pereira",
    isRecurring: false,
    channel: "web",
    type: "pickup",
    status: "new",
    items: [
      { id: "op3", productName: "Açaí 700ml", quantity: 1, unitPrice: 34.9, discount: 0, options: [{ name: "Leite em pó", price: 3.9 }, { name: "Banana", price: 2.9 }] },
    ],
    subtotal: 41.7,
    deliveryFee: 0,
    total: 41.7,
    payment: { id: "pay2", provider: "manual", method: "cash", status: "pending", amount: 41.7 },
    createdAt: "2024-01-15T14:32:00",
    minutesAgo: 5,
    restaurantId: "r1",
  },
  {
    id: "3",
    number: "#5091",
    customerId: "u3",
    customerName: "Ana Costa",
    customerPhone: "(11) 98888-5678",
    isRecurring: true,
    channel: "app",
    type: "delivery",
    status: "preparing",
    items: [
      { id: "op4", productName: "Açaí 300ml", quantity: 2, unitPrice: 18.9, discount: 0, options: [] },
      { id: "op5", productName: "Paçoca", quantity: 1, unitPrice: 3.5, discount: 0, options: [] },
    ],
    subtotal: 41.3,
    deliveryFee: 5.99,
    total: 47.29,
    payment: { id: "pay3", provider: "mercadopago", method: "credit_card", status: "approved", amount: 47.29 },
    createdAt: "2024-01-15T14:20:00",
    acceptedAt: "2024-01-15T14:22:00",
    preparingAt: "2024-01-15T14:22:00",
    minutesAgo: 15,
    restaurantId: "r1",
    deliveryZoneName: "Zona Norte",
    address: { street: "Av. Brasil", number: "1200", neighborhood: "Jardim América", city: "São Paulo", cep: "01430-000" },
  },
  {
    id: "4",
    number: "#5090",
    customerId: "u4",
    customerName: "Carlos Mendes",
    customerPhone: "(11) 97777-9012",
    isRecurring: true,
    channel: "app",
    type: "delivery",
    status: "delivered",
    items: [{ id: "op6", productName: "Açaí 1L", quantity: 1, unitPrice: 49.9, discount: 5, options: [{ name: "Morango", price: 5.9 }] }],
    subtotal: 55.8,
    deliveryFee: 5.99,
    total: 61.79,
    payment: { id: "pay4", provider: "mercadopago", method: "pix", status: "approved", amount: 61.79 },
    createdAt: "2024-01-15T13:50:00",
    acceptedAt: "2024-01-15T13:52:00",
    preparingAt: "2024-01-15T13:52:00",
    deliveredAt: "2024-01-15T14:20:00",
    minutesAgo: 45,
    restaurantId: "r1",
    deliveryZoneName: "Centro",
    address: { street: "Rua Augusta", number: "500", neighborhood: "Consolação", city: "São Paulo", cep: "01304-000" },
  },
  {
    id: "5",
    number: "#5089",
    customerId: "u5",
    customerName: "Fernanda Lima",
    isRecurring: false,
    channel: "web",
    type: "pickup",
    status: "delivered",
    items: [
      { id: "op7", productName: "Açaí 500ml", quantity: 1, unitPrice: 25.9, discount: 10, options: [] },
      { id: "op8", productName: "Morango", quantity: 1, unitPrice: 5.9, discount: 0, options: [] },
    ],
    subtotal: 31.8,
    deliveryFee: 0,
    total: 31.8,
    payment: { id: "pay5", provider: "mercadopago", method: "credit_card", status: "approved", amount: 31.8 },
    createdAt: "2024-01-15T13:30:00",
    acceptedAt: "2024-01-15T13:32:00",
    deliveredAt: "2024-01-15T13:50:00",
    minutesAgo: 65,
    restaurantId: "r1",
  },
  {
    id: "6",
    number: "#5088",
    customerId: "u6",
    customerName: "Roberto Santos",
    isRecurring: false,
    channel: "whatsapp",
    type: "delivery",
    status: "canceled",
    items: [{ id: "op9", productName: "Açaí 300ml", quantity: 1, unitPrice: 18.9, discount: 0, options: [] }],
    subtotal: 18.9,
    deliveryFee: 5.99,
    total: 24.89,
    payment: { id: "pay6", provider: "manual", method: "cash", status: "pending", amount: 24.89 },
    createdAt: "2024-01-15T13:15:00",
    minutesAgo: 80,
    restaurantId: "r1",
    deliveryZoneName: "Zona Sul",
    address: { street: "Rua Vergueiro", number: "800", neighborhood: "Liberdade", city: "São Paulo", cep: "01504-000" },
  },
];

export const mockProducts: Product[] = [
  {
    id: "1", name: "Açaí 300ml", description: "Açaí puro batido na hora", imageUrl: "", price: 18.9, discountPercentage: 0,
    categoryId: "1", categoryName: "Açaí", restaurantId: "r1", isActive: true, sales: 45,
    optionGroups: [
      { id: "og1", name: "Adicionais", required: false, minSelect: 0, maxSelect: 5, options: [
        { id: "o1", name: "Granola", price: 4.9 }, { id: "o2", name: "Leite em pó", price: 3.9 }, { id: "o3", name: "Banana", price: 2.9 },
      ]},
    ],
  },
  {
    id: "2", name: "Açaí 500ml", description: "Açaí puro batido com banana", imageUrl: "", price: 25.9, discountPercentage: 10,
    categoryId: "1", categoryName: "Açaí", restaurantId: "r1", isActive: true, sales: 38,
    optionGroups: [
      { id: "og2", name: "Adicionais", required: false, minSelect: 0, maxSelect: 5, options: [
        { id: "o4", name: "Granola", price: 4.9 }, { id: "o5", name: "Morango", price: 5.9 }, { id: "o6", name: "Paçoca", price: 3.5 },
      ]},
      { id: "og3", name: "Tamanho da cobertura", required: true, minSelect: 1, maxSelect: 1, options: [
        { id: "o7", name: "Pequena", price: 0 }, { id: "o8", name: "Média", price: 2.0 }, { id: "o9", name: "Grande", price: 4.0 },
      ]},
    ],
  },
  {
    id: "3", name: "Açaí 700ml", description: "Açaí cremoso com complementos", imageUrl: "", price: 34.9, discountPercentage: 0,
    categoryId: "1", categoryName: "Açaí", restaurantId: "r1", isActive: true, sales: 22, optionGroups: [],
  },
  {
    id: "4", name: "Açaí 1L", description: "Açaí para compartilhar", imageUrl: "", price: 49.9, discountPercentage: 5,
    categoryId: "1", categoryName: "Açaí", restaurantId: "r1", isActive: true, sales: 15, optionGroups: [],
  },
  {
    id: "5", name: "Granola extra", description: "Porção extra de granola crocante", imageUrl: "", price: 4.9, discountPercentage: 0,
    categoryId: "2", categoryName: "Acompanhamentos", restaurantId: "r1", isActive: true, sales: 30, optionGroups: [],
  },
  {
    id: "6", name: "Leite em pó", description: "Cobertura de leite em pó", imageUrl: "", price: 3.9, discountPercentage: 0,
    categoryId: "2", categoryName: "Acompanhamentos", restaurantId: "r1", isActive: true, sales: 25, optionGroups: [],
  },
  {
    id: "7", name: "Banana", description: "Rodelas de banana fresca", imageUrl: "", price: 2.9, discountPercentage: 0,
    categoryId: "2", categoryName: "Acompanhamentos", restaurantId: "r1", isActive: true, sales: 20, optionGroups: [],
  },
  {
    id: "8", name: "Morango", description: "Morangos frescos fatiados", imageUrl: "", price: 5.9, discountPercentage: 0,
    categoryId: "3", categoryName: "Frutas", restaurantId: "r1", isActive: true, sales: 18, optionGroups: [],
  },
];

export const mockCategories: Category[] = [
  { id: "1", name: "Açaí", imageUrl: "", displayOrder: 1, isActive: true, restaurantId: "r1", productCount: 4 },
  { id: "2", name: "Acompanhamentos", imageUrl: "", displayOrder: 2, isActive: true, restaurantId: "r1", productCount: 3 },
  { id: "3", name: "Frutas", imageUrl: "", displayOrder: 3, isActive: true, restaurantId: "r1", productCount: 1 },
  { id: "4", name: "Bebidas", imageUrl: "", displayOrder: 4, isActive: false, restaurantId: "r1", productCount: 0 },
];

export const mockRestaurants: Restaurant[] = [
  {
    id: "r1", name: "Açaí da Vila", slug: "acai-da-vila", imageUrl: "", ownerId: "owner1",
    isActive: true, isOpen: true, deliveryFee: 5.99, deliveryTime: "25-35 min",
    openingTime: "10:00", closingTime: "22:00",
    address: { street: "Rua das Flores", number: "100", neighborhood: "Centro", city: "São Paulo", state: "SP", cep: "01001-000" },
    orders: 156, revenue: 12450.0, rating: 4.8,
  },
  {
    id: "r2", name: "Açaí Tropical", slug: "acai-tropical", imageUrl: "", ownerId: "owner2",
    isActive: true, isOpen: true, deliveryFee: 4.99, deliveryTime: "30-45 min",
    openingTime: "09:00", closingTime: "21:00",
    address: { street: "Av. Paulista", number: "500", neighborhood: "Bela Vista", city: "São Paulo", state: "SP", cep: "01310-000" },
    orders: 98, revenue: 8200.0, rating: 4.5,
  },
  {
    id: "r3", name: "Açaí Premium", slug: "acai-premium", imageUrl: "", ownerId: "owner3",
    isActive: false, isOpen: false, deliveryFee: 6.99, deliveryTime: "20-30 min",
    openingTime: "11:00", closingTime: "23:00",
    address: { street: "Rua Augusta", number: "200", neighborhood: "Consolação", city: "São Paulo", state: "SP", cep: "01304-000" },
    orders: 45, revenue: 3800.0, rating: 4.2,
  },
  {
    id: "r4", name: "Açaí Express", slug: "acai-express", imageUrl: "", ownerId: "owner1",
    isActive: true, isOpen: true, deliveryFee: 3.99, deliveryTime: "15-25 min",
    openingTime: "08:00", closingTime: "20:00",
    address: { street: "Rua Vergueiro", number: "800", neighborhood: "Liberdade", city: "São Paulo", state: "SP", cep: "01504-000" },
    orders: 210, revenue: 18900.0, rating: 4.9,
  },
];

export const mockClients: Client[] = [
  { id: "u1", name: "Maria Silva", email: "maria@email.com", phone: "(11) 99999-1234", orders: 23, totalSpent: 890.5, lastOrder: "Hoje", recurring: true, createdAt: "2023-06-15" },
  { id: "u2", name: "João Pereira", email: "joao@email.com", orders: 1, totalSpent: 45.5, lastOrder: "Hoje", recurring: false, createdAt: "2024-01-15" },
  { id: "u3", name: "Ana Costa", email: "ana@email.com", phone: "(11) 98888-5678", orders: 15, totalSpent: 620.0, lastOrder: "Ontem", recurring: true, createdAt: "2023-09-01" },
  { id: "u4", name: "Carlos Mendes", email: "carlos@email.com", phone: "(11) 97777-9012", orders: 8, totalSpent: 340.0, lastOrder: "3 dias atrás", recurring: true, createdAt: "2023-11-20" },
  { id: "u5", name: "Fernanda Lima", email: "fernanda@email.com", orders: 2, totalSpent: 65.8, lastOrder: "Semana passada", recurring: false, createdAt: "2024-01-10" },
  { id: "u6", name: "Roberto Santos", email: "roberto@email.com", orders: 1, totalSpent: 18.9, lastOrder: "2 semanas atrás", recurring: false, createdAt: "2024-01-02" },
];

export const dailyRevenueData = [
  { day: "Seg", revenue: 1200, orders: 28 },
  { day: "Ter", revenue: 1450, orders: 32 },
  { day: "Qua", revenue: 980, orders: 22 },
  { day: "Qui", revenue: 1680, orders: 38 },
  { day: "Sex", revenue: 2100, orders: 48 },
  { day: "Sáb", revenue: 2450, orders: 55 },
  { day: "Dom", revenue: 1890, orders: 42 },
];

export const orderStatusData = [
  { name: "Finalizados", value: 42, color: "hsl(142, 72%, 40%)" },
  { name: "Em preparo", value: 8, color: "hsl(38, 92%, 50%)" },
  { name: "Cancelados", value: 3, color: "hsl(0, 72%, 51%)" },
];

export const customerTypeData = [
  { name: "Recorrentes", value: 65, color: "hsl(350, 80%, 52%)" },
  { name: "Novos", value: 35, color: "hsl(217, 91%, 60%)" },
];

// Helper to get payment method label
export function paymentMethodLabel(method: Payment["method"]): string {
  const map: Record<Payment["method"], string> = {
    pix: "Pix",
    credit_card: "Cartão de Crédito",
    debit_card: "Cartão de Débito",
    cash: "Dinheiro",
  };
  return map[method];
}

export function paymentStatusLabel(status: Payment["status"]): string {
  const map: Record<Payment["status"], string> = {
    pending: "Pendente",
    approved: "Aprovado",
    rejected: "Rejeitado",
    refunded: "Estornado",
  };
  return map[status];
}

export function orderStatusLabel(status: Order["status"]): string {
  const map: Record<Order["status"], string> = {
    new: "Novo",
    preparing: "Em preparo",
    ready: "Pronto",
    dispatched: "Despachado",
    delivered: "Finalizado",
    canceled: "Cancelado",
  };
  return map[status];
}
