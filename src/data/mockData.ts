export interface MockOrder {
  id: string;
  number: string;
  customerName: string;
  isRecurring: boolean;
  type: "delivery" | "pickup";
  items: { name: string; qty: number }[];
  total: number;
  paymentMethod: "pix" | "card" | "cash";
  paymentStatus: "paid" | "pending";
  status: "new" | "preparing" | "done" | "canceled";
  createdAt: string;
  minutesAgo: number;
  address?: {
    street: string;
    number: string;
    neighborhood: string;
    cep: string;
    reference?: string;
  };
}

export const mockOrders: MockOrder[] = [
  {
    id: "1",
    number: "#5093",
    customerName: "Maria Silva",
    isRecurring: true,
    type: "delivery",
    items: [
      { name: "Açaí 500ml", qty: 1 },
      { name: "Granola extra", qty: 1 },
    ],
    total: 32.9,
    paymentMethod: "pix",
    paymentStatus: "paid",
    status: "new",
    createdAt: "2024-01-15T14:30:00",
    minutesAgo: 3,
    address: {
      street: "Rua das Flores",
      number: "245",
      neighborhood: "Centro",
      cep: "01001-000",
      reference: "Próximo à padaria",
    },
  },
  {
    id: "2",
    number: "#5094",
    customerName: "João Pereira",
    isRecurring: false,
    type: "pickup",
    items: [
      { name: "Açaí 700ml", qty: 1 },
      { name: "Leite em pó", qty: 1 },
      { name: "Banana", qty: 2 },
    ],
    total: 45.5,
    paymentMethod: "cash",
    paymentStatus: "pending",
    status: "new",
    createdAt: "2024-01-15T14:32:00",
    minutesAgo: 5,
  },
  {
    id: "3",
    number: "#5091",
    customerName: "Ana Costa",
    isRecurring: true,
    type: "delivery",
    items: [
      { name: "Açaí 300ml", qty: 2 },
      { name: "Paçoca", qty: 1 },
    ],
    total: 38.0,
    paymentMethod: "card",
    paymentStatus: "paid",
    status: "preparing",
    createdAt: "2024-01-15T14:20:00",
    minutesAgo: 15,
    address: {
      street: "Av. Brasil",
      number: "1200",
      neighborhood: "Jardim América",
      cep: "01430-000",
    },
  },
  {
    id: "4",
    number: "#5090",
    customerName: "Carlos Mendes",
    isRecurring: true,
    type: "delivery",
    items: [{ name: "Açaí 1L", qty: 1 }],
    total: 52.0,
    paymentMethod: "pix",
    paymentStatus: "paid",
    status: "done",
    createdAt: "2024-01-15T13:50:00",
    minutesAgo: 45,
    address: {
      street: "Rua Augusta",
      number: "500",
      neighborhood: "Consolação",
      cep: "01304-000",
    },
  },
  {
    id: "5",
    number: "#5089",
    customerName: "Fernanda Lima",
    isRecurring: false,
    type: "pickup",
    items: [
      { name: "Açaí 500ml", qty: 1 },
      { name: "Morango", qty: 1 },
    ],
    total: 29.9,
    paymentMethod: "card",
    paymentStatus: "paid",
    status: "done",
    createdAt: "2024-01-15T13:30:00",
    minutesAgo: 65,
  },
  {
    id: "6",
    number: "#5088",
    customerName: "Roberto Santos",
    isRecurring: false,
    type: "delivery",
    items: [{ name: "Açaí 300ml", qty: 1 }],
    total: 18.9,
    paymentMethod: "cash",
    paymentStatus: "pending",
    status: "canceled",
    createdAt: "2024-01-15T13:15:00",
    minutesAgo: 80,
    address: {
      street: "Rua Vergueiro",
      number: "800",
      neighborhood: "Liberdade",
      cep: "01504-000",
    },
  },
];

export const mockProducts = [
  { id: "1", name: "Açaí 300ml", description: "Açaí puro batido na hora", price: 18.9, discount: 0, category: "Açaí", image: "", sales: 45 },
  { id: "2", name: "Açaí 500ml", description: "Açaí puro batido com banana", price: 25.9, discount: 10, category: "Açaí", image: "", sales: 38 },
  { id: "3", name: "Açaí 700ml", description: "Açaí cremoso com complementos", price: 34.9, discount: 0, category: "Açaí", image: "", sales: 22 },
  { id: "4", name: "Açaí 1L", description: "Açaí para compartilhar", price: 49.9, discount: 5, category: "Açaí", image: "", sales: 15 },
  { id: "5", name: "Granola extra", description: "Porção extra de granola crocante", price: 4.9, discount: 0, category: "Acompanhamentos", image: "", sales: 30 },
  { id: "6", name: "Leite em pó", description: "Cobertura de leite em pó", price: 3.9, discount: 0, category: "Acompanhamentos", image: "", sales: 25 },
  { id: "7", name: "Banana", description: "Rodelas de banana fresca", price: 2.9, discount: 0, category: "Acompanhamentos", image: "", sales: 20 },
  { id: "8", name: "Morango", description: "Morangos frescos fatiados", price: 5.9, discount: 0, category: "Frutas", image: "", sales: 18 },
];

export const mockCategories = [
  { id: "1", name: "Açaí", order: 1, active: true, productCount: 4 },
  { id: "2", name: "Acompanhamentos", order: 2, active: true, productCount: 3 },
  { id: "3", name: "Frutas", order: 3, active: true, productCount: 1 },
  { id: "4", name: "Bebidas", order: 4, active: false, productCount: 0 },
];

export const mockRestaurants = [
  { id: "1", name: "Açaí da Vila", status: "open", orders: 156, revenue: 12450.0, rating: 4.8, deliveryFee: 5.99, deliveryTime: "25-35 min" },
  { id: "2", name: "Açaí Tropical", status: "open", orders: 98, revenue: 8200.0, rating: 4.5, deliveryFee: 4.99, deliveryTime: "30-45 min" },
  { id: "3", name: "Açaí Premium", status: "closed", orders: 45, revenue: 3800.0, rating: 4.2, deliveryFee: 6.99, deliveryTime: "20-30 min" },
  { id: "4", name: "Açaí Express", status: "open", orders: 210, revenue: 18900.0, rating: 4.9, deliveryFee: 3.99, deliveryTime: "15-25 min" },
];

export const mockClients = [
  { id: "1", name: "Maria Silva", email: "maria@email.com", orders: 23, totalSpent: 890.5, lastOrder: "Hoje", recurring: true },
  { id: "2", name: "João Pereira", email: "joao@email.com", orders: 1, totalSpent: 45.5, lastOrder: "Hoje", recurring: false },
  { id: "3", name: "Ana Costa", email: "ana@email.com", orders: 15, totalSpent: 620.0, lastOrder: "Ontem", recurring: true },
  { id: "4", name: "Carlos Mendes", email: "carlos@email.com", orders: 8, totalSpent: 340.0, lastOrder: "3 dias atrás", recurring: true },
  { id: "5", name: "Fernanda Lima", email: "fernanda@email.com", orders: 2, totalSpent: 65.8, lastOrder: "Semana passada", recurring: false },
  { id: "6", name: "Roberto Santos", email: "roberto@email.com", orders: 1, totalSpent: 18.9, lastOrder: "2 semanas atrás", recurring: false },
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
