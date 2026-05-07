# Project Technical Documentation

> **Purpose**: Single source of truth for AI coding assistants (e.g., Codex, Copilot, Lovable).  
> **Last updated**: 2026-04-13  
> **Language**: English (code labels in pt-BR where applicable)

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Architecture Overview](#2-architecture-overview)
3. [Tech Stack](#3-tech-stack)
4. [Folder Structure](#4-folder-structure)
5. [Data Model](#5-data-model)
6. [Admin Dashboard Modules](#6-admin-dashboard-modules)
7. [Roles and Permissions](#7-roles-and-permissions)
8. [Authentication Flow](#8-authentication-flow)
9. [Delivery Zones Feature](#9-delivery-zones-feature)
10. [Product Options System](#10-product-options-system)
11. [Integration Plan](#11-integration-plan)
12. [Known Issues and Gaps](#12-known-issues-and-gaps)
13. [Future Improvements](#13-future-improvements)
14. [Summary for AI Assistants](#14-summary-for-ai-assistants)

---

## 1. Project Overview

This system is a **food delivery platform** targeting the Brazilian market, similar in concept to iFood. It is composed of two distinct applications:

### B2C Application (`/foods`)

The consumer-facing delivery app. Customers browse restaurants, build carts, and place orders with Pix or card payments. Built with **Next.js 14 (App Router)** and backed by **Prisma + PostgreSQL**.

### B2B Admin Dashboard (`/opera-es-da-casa`)

The administrative panel for platform operators and restaurant managers. Handles restaurant management, order operations, financial analytics, menu CRUD, delivery zone configuration, and role-based access. Built as a standalone **React + Vite** SPA using shadcn/ui components.

**Key relationship**: Both apps share the same PostgreSQL database (via Prisma schema in the Next.js app). The admin dashboard currently uses mock data but is architecturally designed to consume the same API routes exposed by the Next.js backend.

---

## 2. Architecture Overview

### Why Two Separate Apps?

| Concern | B2C (Next.js) | B2B (React/Vite) |
|---------|---------------|-------------------|
| Users | Customers | Admins, sellers, managers |
| Rendering | SSR + client | Client-only SPA |
| Auth | NextAuth | Custom AuthContext (demo) |
| Data | Prisma ORM | Mock data (to be replaced) |
| Deployment | Vercel / Node | Static hosting / Lovable |

### Communication Strategy

The admin dashboard should communicate with the Next.js backend **exclusively via API routes** (`/api/*`). The dashboard never accesses the database directly — it calls REST endpoints that the Next.js app exposes.

```
┌──────────────┐     HTTP/REST      ┌──────────────────┐
│  Admin SPA   │ ──────────────────▶ │  Next.js API      │
│  (React)     │                     │  /api/orders      │
│              │ ◀────────────────── │  /api/restaurants  │
└──────────────┘    JSON responses   │  /api/products     │
                                     │  Prisma ◀▶ PG     │
                                     └──────────────────┘
```

### Future Direction

- **Short-term**: Keep separate apps; connect via API.
- **Medium-term**: Migrate admin routes into the Next.js app under `app/(admin)/` route group.
- **Long-term**: Unified monolith with shared auth, shared components, and SSR for admin pages.

---

## 3. Tech Stack

### Frontend — Customer App (Next.js)

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Auth | NextAuth.js |
| State | React Context (`cart.tsx`) |
| ORM | Prisma (client-side calls via API routes) |

### Frontend — Admin Dashboard (React/Vite)

| Layer | Technology |
|-------|------------|
| Framework | React 18 + Vite 5 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v3 |
| Components | shadcn/ui (Radix primitives) |
| Routing | React Router v6 |
| State | React Context (AuthContext, RoleContext, ThemeContext) |
| Charts | Recharts |
| Data | TanStack React Query (configured, not yet connected) |
| Icons | Lucide React |
| Notifications | Sonner + custom toast |

### Backend

| Layer | Technology |
|-------|------------|
| Runtime | Node.js |
| Framework | Next.js API Routes |
| ORM | Prisma |
| Database | PostgreSQL |
| Auth | NextAuth.js |
| Payments | Stripe / Mercado Pago (planned) |

---

## 4. Folder Structure

### `/foods` — Next.js Customer App

```
foods/
├── app/
│   ├── (home)/              # Landing, restaurant listing
│   ├── restaurants/[id]/    # Restaurant detail + menu
│   ├── cart/                # Cart + checkout
│   ├── orders/              # Customer order history
│   ├── api/                 # API routes (REST endpoints)
│   │   ├── restaurant/
│   │   ├── order/
│   │   └── product/
│   ├── _components/         # Shared UI components
│   ├── _context/
│   │   └── cart.tsx          # Cart state management
│   ├── _helpers/             # Utilities (price formatting, etc.)
│   └── layout.tsx
├── prisma/
│   └── schema.prisma         # Source of truth for data model
├── public/
└── next.config.js
```

**Key responsibilities**:
- `app/api/*` — All backend logic (CRUD, order creation, payment processing)
- `prisma/schema.prisma` — Canonical data model
- `app/_context/cart.tsx` — Client-side cart state
- `app/_components/` — Reusable UI (restaurant cards, product lists, price badges)

### `/opera-es-da-casa` — Admin Dashboard (React/Vite)

```
opera-es-da-casa/
├── src/
│   ├── components/
│   │   ├── admin/
│   │   │   ├── AdminLayout.tsx        # Super Admin layout wrapper
│   │   │   ├── PainelLayout.tsx       # Restaurant operator layout
│   │   │   ├── AdminSidebar.tsx       # Role-aware sidebar navigation
│   │   │   ├── AdminTopbar.tsx        # Top bar with user info, theme, mute
│   │   │   ├── OrderDetailSheet.tsx   # Reusable order detail side-sheet
│   │   │   └── ProtectedRoute.tsx     # Auth + role guard component
│   │   └── ui/                        # shadcn/ui primitives
│   ├── contexts/
│   │   ├── AuthContext.tsx            # Demo auth (login/logout/session)
│   │   ├── RoleContext.tsx            # Current role + restaurant context
│   │   └── ThemeContext.tsx           # Light/dark mode toggle
│   ├── data/
│   │   └── mockData.ts               # Mock data + TypeScript interfaces
│   ├── hooks/
│   │   ├── useNewOrderSound.ts       # Web Audio API alert for new orders
│   │   └── use-mobile.tsx            # Responsive breakpoint hook
│   ├── pages/
│   │   ├── Login.tsx                  # Login page with demo credentials
│   │   ├── Index.tsx                  # Landing redirect
│   │   └── admin/
│   │       ├── SuperAdminDashboard.tsx    # Platform KPIs + charts
│   │       ├── RestaurantDashboard.tsx    # Operational order management
│   │       ├── Pedidos.tsx                # Order list + filters
│   │       ├── Cardapio.tsx               # Product + category CRUD
│   │       ├── Delivery.tsx               # Delivery zone management
│   │       ├── Financeiro.tsx             # Financial analytics
│   │       ├── Restaurantes.tsx           # Restaurant CRUD (admin only)
│   │       ├── Clientes.tsx               # Customer list
│   │       └── Configuracoes.tsx          # Settings
│   └── lib/
│       └── utils.ts                   # cn() utility
├── index.html
├── vite.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

---

## 5. Data Model

The canonical data model lives in `prisma/schema.prisma` inside the Next.js app. The admin dashboard mirrors these types in `src/data/mockData.ts`. Below is the effective model:

### User

| Field | Type | Notes |
|-------|------|-------|
| id | String (UUID) | Primary key |
| name | String | |
| email | String | Unique |
| role | Enum: `ADMIN`, `SELLER`, `MANAGER`, `CUSTOMER` | Determines access level |
| phone | String? | Optional |
| createdAt | DateTime | |

### Restaurant

| Field | Type | Notes |
|-------|------|-------|
| id | String (UUID) | |
| name | String | |
| slug | String | URL-safe identifier for routing (`/painel/:slug`) |
| imageUrl | String | |
| ownerId | String | FK → User. Determines who can manage this restaurant |
| isActive | Boolean | Platform-level toggle |
| isOpen | Boolean | Operational toggle (open for orders) |
| deliveryFee | Float | **Deprecated** — use DeliveryZone fees instead |
| deliveryTime | String | Legacy field |
| openingTime | String | |
| closingTime | String | |
| address | Object | `{ street, number, neighborhood, city, state, cep, complement?, reference?, latitude?, longitude? }` |
| deliveryZones | DeliveryZone[] | Relation — list of delivery zones |

### Category

| Field | Type | Notes |
|-------|------|-------|
| id | String | |
| name | String | |
| imageUrl | String | |
| displayOrder | Int | Sort order |
| isActive | Boolean | |
| restaurantId | String | FK → Restaurant |
| productCount | Int | Derived/cached count |

### Product

| Field | Type | Notes |
|-------|------|-------|
| id | String | |
| name | String | |
| description | String | |
| imageUrl | String | |
| price | Float | Base price |
| discountPercentage | Float | 0-100 |
| categoryId | String | FK → Category |
| categoryName | String | Denormalized for display |
| restaurantId | String | FK → Restaurant |
| isActive | Boolean | |
| optionGroups | ProductOptionGroup[] | Nested relation |
| sales | Int | Aggregated count |

### ProductOptionGroup

| Field | Type | Notes |
|-------|------|-------|
| id | String | |
| name | String | e.g., "Adicionais", "Tamanho" |
| required | Boolean | Must the customer select from this group? |
| minSelect | Int | Minimum options to select |
| maxSelect | Int | Maximum options to select |
| options | ProductOption[] | |

### ProductOption

| Field | Type | Notes |
|-------|------|-------|
| id | String | |
| name | String | e.g., "Granola", "Morango" |
| price | Float | Added to base product price |

### Order

| Field | Type | Notes |
|-------|------|-------|
| id | String | |
| number | String | Display number (e.g., "#5093") |
| customerId | String | FK → User |
| customerName | String | Denormalized |
| customerPhone | String? | |
| isRecurring | Boolean | Returning customer flag |
| channel | Enum: `app`, `web`, `whatsapp` | Order origin |
| type | Enum: `delivery`, `pickup` | |
| status | Enum: `new`, `preparing`, `ready`, `dispatched`, `delivered`, `canceled` | |
| items | OrderProduct[] | |
| subtotal | Float | |
| deliveryFee | Float | Snapshot from selected zone |
| deliveryZoneName | String? | Snapshot — persisted for history |
| total | Float | |
| payment | Payment | |
| notes | String? | Customer notes |
| address | OrderAddress? | Delivery address if type=delivery |
| createdAt | DateTime | |
| acceptedAt | DateTime? | When restaurant accepted |
| preparingAt | DateTime? | When prep started |
| deliveredAt | DateTime? | When delivered/picked up |
| minutesAgo | Int | Computed for real-time display |
| restaurantId | String | FK → Restaurant |

### OrderProduct

| Field | Type | Notes |
|-------|------|-------|
| id | String | |
| productName | String | Snapshot at time of order |
| quantity | Int | |
| unitPrice | Float | Snapshot at time of order |
| discount | Float | Discount applied |
| options | OrderProductOption[] | Selected options snapshot |

### OrderProductOption

| Field | Type | Notes |
|-------|------|-------|
| name | String | |
| price | Float | |

### Payment

| Field | Type | Notes |
|-------|------|-------|
| id | String | |
| provider | Enum: `stripe`, `mercadopago`, `manual` | |
| method | Enum: `pix`, `credit_card`, `debit_card`, `cash` | |
| status | Enum: `pending`, `approved`, `rejected`, `refunded` | |
| amount | Float | |

### DeliveryZone

| Field | Type | Notes |
|-------|------|-------|
| id | String (UUID) | |
| name | String | e.g., "Centro", "Zona Norte" |
| deliveryFee | Float | >= 0 |
| deliveryTimeMin | Int? | Minutes |
| deliveryTimeMax | Int? | Minutes |
| isActive | Boolean | |
| restaurantId | String | FK → Restaurant |
| createdAt | DateTime | |
| updatedAt | DateTime | |

### Current Limitations of the Prisma Schema

> These are gaps in the **actual** `prisma/schema.prisma` that the admin dashboard already models in its mock data but are NOT yet in the real database:

- **No `role` field on User** — the Prisma schema may not yet have the `ADMIN/SELLER/MANAGER/CUSTOMER` enum
- **No `Restaurant.ownerId`** — ownership relation may be missing
- **No `DeliveryZone` model** — exists only in admin mock data
- **No `ProductOptionGroup` / `ProductOption` models** — exists only in admin mock data
- **No `Payment` entity** — payment fields may be inline on Order
- **No `Order.deliveryZoneName`** — zone snapshot not yet persisted
- **No `Order.channel`** — order origin tracking not in schema
- **No `Order.acceptedAt` / `preparingAt`** — status timestamps may be missing
- **Categories may be partially global** — not consistently scoped to restaurants

---

## 6. Admin Dashboard Modules

### Super Admin Dashboard (`/admin`)

Platform-level overview for ADMIN users.

**KPIs**: Total restaurants, active restaurants, currently open, today's orders, today's revenue, new customers.

**Charts**: Orders per day (line), top restaurants by order volume (bar), open vs closed (donut), new vs recurring customers (donut).

**Tables**: Restaurants with most cancellations, restaurants with no orders today, recently registered restaurants.

### Restaurant Dashboard (`/painel/:slug`)

Operational dashboard for restaurant operators.

**Left panel**: Status cards (completed, preparing, canceled), top products bar, customer type donut chart.

**Right panel**: Real-time order feed with tabs (new / preparing / delivered). New orders show accept/reject actions. Order values are **hidden until accepted** (business rule).

### Pedidos (`/admin/pedidos` or `/painel/:slug/pedidos`)

Full order list with status filters, search, and clickable rows opening `OrderDetailSheet` side panel.

### Cardápio (`/painel/:slug/cardapio`)

Product and category management. Supports:
- Category CRUD (name, image, display order, active toggle)
- Product CRUD with option group configuration
- Option groups: name, required flag, min/max select, list of options with prices

### Restaurantes (`/admin/restaurantes`)

Super admin only. CRUD for restaurants: name, slug, image, owner, delivery fee, delivery time, active/open toggles, full address fields.

### Financeiro (`/admin/financeiro` or `/painel/:slug/financeiro`)

Financial analytics with date range filtering: today, yesterday, 7d, 15d, 30d, previous month, custom range.

**Metrics**: Total revenue, paid orders, pending orders, period comparison.

**Charts**: Revenue trend line, orders trend, payment method breakdown.

### Delivery (`/painel/:slug/delivery`)

Delivery zone CRUD for a specific restaurant. Each zone: name, fee, optional min/max delivery time, active toggle. Modal-based create/edit forms.

### Clientes (`/admin/clientes`)

Customer list: name, email, phone, order count, total spent, last order, recurring flag.

---

## 7. Roles and Permissions

### Role Definitions

| Role | Scope | Description |
|------|-------|-------------|
| `ADMIN` | Platform | Super admin. Full access to all routes including `/admin` |
| `SELLER` | Restaurant | Restaurant operator. Access to `/painel/:slug` for their restaurant |
| `MANAGER` | Restaurant | Restaurant manager. Same as SELLER (may have elevated permissions later) |
| `CUSTOMER` | None | End customer. Cannot access admin or painel routes |

### Route Access Matrix

| Route | ADMIN | SELLER | MANAGER | CUSTOMER |
|-------|-------|--------|---------|----------|
| `/admin` | ✅ | ❌ | ❌ | ❌ |
| `/admin/restaurantes` | ✅ | ❌ | ❌ | ❌ |
| `/admin/clientes` | ✅ | ❌ | ❌ | ❌ |
| `/admin/financeiro` | ✅ | ❌ | ❌ | ❌ |
| `/admin/pedidos` | ✅ | ❌ | ❌ | ❌ |
| `/painel/:slug` | ✅ | ✅* | ✅* | ❌ |
| `/painel/:slug/pedidos` | ✅ | ✅* | ✅* | ❌ |
| `/painel/:slug/cardapio` | ✅ | ✅* | ✅* | ❌ |
| `/painel/:slug/delivery` | ✅ | ✅* | ✅* | ❌ |
| `/painel/:slug/financeiro` | ✅ | ✅* | ✅* | ❌ |

> *\* Only if `Restaurant.ownerId` matches the authenticated user's ID.*

### Sidebar Navigation

**Super Admin sidebar**: Tela Inicial, Restaurantes, Clientes, Financeiro, Configurações, (optionally Pedidos for global view).

**Restaurant operator sidebar**: Tela Inicial, Pedidos, Cardápio, Delivery, Financeiro.

---

## 8. Authentication Flow

### Current Implementation (Admin Dashboard)

The admin dashboard uses a **demo authentication system** via `AuthContext.tsx`:

- Credentials are hardcoded for development:
  - `admin@food.com` / `admin123` → ADMIN
  - `seller@food.com` / `seller123` → SELLER
  - `manager@food.com` / `manager123` → MANAGER
- Session persisted in `sessionStorage`
- `ProtectedRoute` component wraps route groups and checks:
  1. Is the user authenticated? → If not, redirect to `/login`
  2. Does the user's role match `allowedRoles`? → If not, show "Access denied"

### Target Implementation (Production)

- Replace demo auth with NextAuth session validation
- Admin dashboard calls `/api/auth/session` to verify token
- Role comes from the database (`User.role` field)
- Restaurant access validated by checking `Restaurant.ownerId === session.user.id`

### Login Redirect Logic

```
Unauthenticated → /login
ADMIN login → /admin
SELLER/MANAGER login → /painel/{owned-restaurant-slug}
CUSTOMER login → / (homepage, no admin access)
```

---

## 9. Delivery Zones Feature

### Overview

Replaces the single `Restaurant.deliveryFee` with a per-zone delivery fee system. Each restaurant defines named delivery zones (e.g., neighborhoods) with individual fees.

### Data Model

```
DeliveryZone {
  id               String   @id @default(uuid())
  name             String   // "Centro", "Zona Norte"
  deliveryFee      Float    // >= 0
  deliveryTimeMin  Int?     // estimated min minutes
  deliveryTimeMax  Int?     // estimated max minutes
  isActive         Boolean  @default(true)
  restaurantId     String   // FK → Restaurant
  createdAt        DateTime
  updatedAt        DateTime
}
```

### Checkout Flow Impact

1. Customer selects delivery type
2. System fetches active `DeliveryZone` records for the restaurant
3. Customer selects a zone from the list
4. Zone's `deliveryFee` is added to the order total
5. Order stores `deliveryFee` (numeric) and `deliveryZoneName` (snapshot string)

### Admin Management

Restaurant operators manage zones via `/painel/:slug/delivery`:
- Create/edit/delete zones
- Toggle active status
- Set fee and optional time estimates

### Important Notes

- **No geolocation** — zones are selected manually by the customer
- **No radius-based delivery** — zones are name-based only
- `deliveryZoneName` on Order is a snapshot for historical accuracy
- `Restaurant.deliveryFee` is **deprecated** but kept for backward compatibility

---

## 10. Product Options System

### Overview

Products can have multiple **option groups**, each containing multiple **options**. This enables configurations like "choose your toppings", "select size", or "pick extras".

### Structure

```
Product
  └── optionGroups: ProductOptionGroup[]
        ├── name: "Adicionais"
        ├── required: false
        ├── minSelect: 0
        ├── maxSelect: 5
        └── options: ProductOption[]
              ├── { name: "Granola", price: 4.90 }
              ├── { name: "Morango", price: 5.90 }
              └── { name: "Paçoca", price: 3.50 }
```

### Validation Rules

| Field | Rule |
|-------|------|
| `required` | If true, customer must select at least `minSelect` options |
| `minSelect` | Minimum number of options (0 if not required) |
| `maxSelect` | Maximum number of options (1 = radio/single-select, >1 = checkbox/multi-select) |
| `option.price` | Added to the product base price per selected option |

### Admin UI

The product create/edit form in Cardápio includes:
- Dynamic add/remove of option groups
- Within each group: dynamic add/remove of options
- Fields for `required`, `minSelect`, `maxSelect` per group
- Fields for `name`, `price` per option
- Labels in pt-BR

### Checkout Impact

- Selected options are stored as `OrderProductOption[]` on each `OrderProduct`
- Each option's price is snapshotted at order time
- Options affect the line item total: `unitPrice + sum(selectedOptions.price)`

---

## 11. Integration Plan

### Phase 1: API Connection (Recommended First Step)

Replace mock data in the admin dashboard with real API calls to the Next.js backend.

**Required API endpoints**:

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/auth/session` | GET | Validate admin session |
| `/api/restaurants` | GET, POST | List/create restaurants |
| `/api/restaurants/:id` | GET, PUT, DELETE | Restaurant CRUD |
| `/api/restaurants/:id/products` | GET, POST | Product management |
| `/api/restaurants/:id/categories` | GET, POST | Category management |
| `/api/restaurants/:id/orders` | GET | Order list with filters |
| `/api/orders/:id` | GET, PUT | Order detail and status updates |
| `/api/orders/:id/accept` | POST | Accept order |
| `/api/restaurants/:id/delivery-zones` | GET, POST | Delivery zone management |
| `/api/restaurants/:id/financeiro` | GET | Financial metrics |
| `/api/clients` | GET | Client list |

**Implementation approach**:
1. Create an API client module (`src/lib/api.ts`) with typed fetch wrappers
2. Replace mock data imports with React Query hooks (`useQuery`, `useMutation`)
3. Handle loading/error states in each page
4. Configure CORS on the Next.js backend to allow admin dashboard origin

### Phase 2: Authentication Sync

| Step | Action |
|------|--------|
| 1 | Add admin login endpoint to Next.js (`/api/auth/admin-login`) |
| 2 | Store JWT or session cookie accessible by admin dashboard |
| 3 | Replace `AuthContext` demo logic with real session check |
| 4 | Validate role on every API call (server-side middleware) |

### Phase 3: Migration into Next.js (Optional)

If the team decides to unify both apps:

1. Create `app/(admin)/` route group in Next.js
2. Move admin pages as Server Components where possible
3. Keep client components for interactive parts (order management, charts)
4. Share Prisma client directly (no API layer needed)
5. Use NextAuth session for role-based middleware

**Important**: Do NOT convert the React dashboard to Next.js as a first step. The API-based integration is simpler, lower-risk, and allows independent deployment.

---

## 12. Known Issues and Gaps

### Data Model Gaps

| Issue | Impact | Priority |
|-------|--------|----------|
| No `Payment` table in Prisma | Payment data is inline/missing; no refund tracking | High |
| No price snapshot on `OrderProduct` | If product price changes, historical orders show wrong prices | High |
| No `User.role` enum in Prisma | Role-based access not enforceable at DB level | High |
| No `Restaurant.ownerId` | Cannot determine who manages which restaurant | High |
| No `DeliveryZone` model | Single fixed fee per restaurant | Medium |
| No `ProductOptionGroup` / `ProductOption` | Options not persistable | Medium |
| Categories partially global | Some categories not scoped to restaurants | Medium |
| No `Order.channel` field | Cannot track order origin | Low |
| No `Order.acceptedAt` / `preparingAt` | Status timestamps not tracked | Medium |

### Checkout Issues

- Checkout calculates delivery fee from a single `Restaurant.deliveryFee` — no zone selection
- No validation that selected products belong to the restaurant
- No stock/availability check

### Authentication Issues

- Admin dashboard uses hardcoded demo credentials
- No real session management
- No CSRF protection
- No token refresh logic

### UI/UX Issues

- Order values are hidden before acceptance (by design), but the business rule is only enforced client-side
- Sound alerts use Web Audio API — may not work in all browsers without user interaction first
- Mobile bottom navigation exists but hasn't been thoroughly tested

---

## 13. Future Improvements

### High Priority

| Feature | Description |
|---------|-------------|
| **Payment model** | Create `Payment` table with provider, method, status, amount, refund support |
| **Order status history** | Track every status change with timestamp and actor |
| **Restaurant ownership** | Add `ownerId` FK on Restaurant; enforce in API middleware |
| **Roles system** | Add `role` enum to User; enforce in NextAuth callbacks |
| **Price snapshots** | Store product prices at order time in `OrderProduct` |

### Medium Priority

| Feature | Description |
|---------|-------------|
| **Delivery zones** | Create `DeliveryZone` Prisma model and API endpoints |
| **Product option groups** | Create `ProductOptionGroup` + `ProductOption` Prisma models |
| **Real-time updates** | WebSocket or polling for live order feed in restaurant dashboard |
| **Multi-tenant middleware** | Ensure API routes scope data to the authenticated restaurant |
| **Order printing** | Generate thermal printer-compatible order receipts |

### Low Priority

| Feature | Description |
|---------|-------------|
| **Analytics improvements** | Cohort analysis, retention metrics, heatmaps |
| **Delivery optimization** | Route estimation, driver assignment |
| **Push notifications** | Browser/mobile notifications for new orders |
| **Audit log** | Track admin actions (who changed what, when) |
| **Internationalization** | Support for languages beyond pt-BR |

---

## 14. Summary for AI Assistants

### What Already Exists

- ✅ Full admin dashboard UI with role-based routing (`/admin` vs `/painel/:slug`)
- ✅ Super Admin dashboard with platform KPIs and charts
- ✅ Restaurant operational dashboard with real-time order management
- ✅ Order detail side-sheet with status transitions and business rules
- ✅ Business rule: order values hidden until acceptance
- ✅ Product CRUD with option group management UI
- ✅ Category CRUD with modal forms
- ✅ Delivery zone management UI
- ✅ Financial analytics with date range filtering
- ✅ Restaurant CRUD (admin only)
- ✅ Client listing
- ✅ Sound alerts for new orders (Web Audio API)
- ✅ Demo authentication with role-based redirects
- ✅ Light/dark theme toggle
- ✅ Responsive layout with mobile bottom navigation
- ✅ TypeScript interfaces matching the target Prisma schema
- ✅ B2C Next.js app with customer flow (browse, cart, checkout, orders)

### What Is Missing

- ❌ Real API integration (dashboard uses mock data)
- ❌ Real authentication (demo credentials only)
- ❌ Prisma schema updates for roles, ownership, zones, options, payments
- ❌ Server-side authorization middleware
- ❌ Real-time data (WebSocket/polling)
- ❌ CORS configuration for cross-origin API calls
- ❌ E2E tests for admin flows
- ❌ Order status history tracking
- ❌ Multi-tenant data scoping in API routes

### What Should NOT Be Assumed

- ⚠️ The admin dashboard is NOT a Next.js app — it is React + Vite
- ⚠️ Mock data does NOT come from the database — it is hardcoded in `mockData.ts`
- ⚠️ `AuthContext` is NOT connected to NextAuth — it uses demo credentials
- ⚠️ The Prisma schema may NOT yet have all fields the admin UI expects (roles, zones, option groups)
- ⚠️ `Restaurant.deliveryFee` is deprecated in the admin UI but may still be the only field in Prisma
- ⚠️ Payment is modeled as a sub-object on Order in mock data, NOT as a separate Prisma table

### How to Safely Extend the System

1. **Always check `prisma/schema.prisma`** before adding API endpoints — the admin UI types may be ahead of the actual schema
2. **Add Prisma migrations** for any new fields/tables before building API routes
3. **Use the admin dashboard's TypeScript interfaces** in `mockData.ts` as the target schema shape
4. **Replace mock imports one module at a time** with React Query hooks calling real API endpoints
5. **Test role-based access** by logging in with different demo credentials before connecting real auth
6. **Keep the admin dashboard deployable independently** until the team decides to migrate into Next.js
