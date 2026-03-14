# GROPRO - B2B EasyOrder Platform Development Checklist
> Target Market: Morocco | Stack: React + TypeScript + Vite + Tailwind CSS

---

## PHASE 1 — Project Setup & Configuration

### 1.1 Scaffold the Project
- [x] Initialize project with Vite + React + TypeScript template
- [x] Install Tailwind CSS and configure `tailwind.config.js`
- [x] Install Lucide React icon library
- [x] Set up `tsconfig.json` with strict mode
- [x] Set up folder structure (`/components`, `/hooks`, `/data`, `/types`, `/utils`)
- [x] Configure path aliases in `vite.config.ts` (e.g. `@/`)
- [x] Add `.env` file for environment variables (WhatsApp number, admin PIN)
- [ ] Set up ESLint + Prettier for code quality

### 1.2 Global Styles & Theme
- [x] Configure Tailwind base styles in `index.css`
- [x] Define custom color palette (brand colors) in Tailwind config
- [x] Add RTL (Right-to-Left) utility classes via `dir` attribute
- [x] Set up global font (Cairo — Arabic-compatible)
- [x] Configure `dir="rtl"` / `dir="ltr"` dynamic switching on `<html>` tag

---

## PHASE 2 — Type Definitions & Data Layer

### 2.1 TypeScript Types
- [x] Define `Product` type: `id`, `name`, `nameAr`, `nameFr`, `brand`, `category`, `price`, `unit`, `image`, `description`
- [x] Define `Promotion` type: `id`, `title`, `subtitle`, `tag`, `image`, `colorScheme`
- [x] Define `CartState` type: `productId` → `quantity` mapping (Record)
- [x] Define `Language` type: `'en' | 'ar' | 'fr'`
- [x] Define `Category` type / enum
- [x] Define `ColorTheme` type for promotion themes (`blueOcean`, `sunsetOrange`, `forestGreen`, `berryPurple`, `midnight`)

### 2.2 Static Data / Seed Data
- [x] Create `/data/products.ts` with initial product seed data (Arabic + French + English names)
- [x] Create `/data/promotions.ts` with sample promotional banners
- [x] Create categories in `/types/index.ts` with all product categories
- [x] Create `/data/translations.ts` with all UI string keys for EN / AR / FR

---

## PHASE 3 — Internationalization (i18n)

### 3.1 Language System
- [x] Create language context (`LanguageContext`) with provider
- [x] Implement `useLanguage()` custom hook
- [x] Store selected language in `localStorage` for persistence
- [x] Implement `t(key)` translation helper function
- [x] Add all EN translation strings
- [x] Add all AR translation strings
- [x] Add all FR translation strings

### 3.2 RTL Support
- [x] Dynamically set `document.documentElement.dir` on language change
- [x] Ensure Tailwind classes flip correctly for RTL (use `rtl:` variant or `dir` attribute)
- [x] Test all layouts in RTL mode
- [x] Ensure text alignment, icon positions, and flex directions are RTL-aware

---

## PHASE 4 — Core UI Components

### 4.1 Layout Components
- [x] `Header` component
  - [x] Logo / brand name
  - [x] Language switcher (EN / AR / FR toggle)
  - [x] Cart icon with item count badge
  - [x] Admin dashboard icon/button
- [ ] `Footer` component (minimal — contact info, WhatsApp link)
- [x] `Layout` wrapper component (applies dir, font, padding via App.tsx)

### 4.2 Language Switcher
- [x] Render three language buttons (EN / AR / FR)
- [x] Highlight active language
- [x] On click: update context + flip `dir` attribute

### 4.3 Cart Badge
- [x] Show total number of unique items (or total quantity)
- [x] Animate on count change (bounce animation)
- [x] Clear/zero state when cart is empty

---

## PHASE 5 — Product Catalog (Customer-Facing)

### 5.1 Category Filter Bar
- [x] Render category chips horizontally (scrollable on mobile)
- [x] "All" chip as default selection
- [x] Highlight active category chip
- [x] On click: filter product grid

### 5.2 Search Bar
- [x] Real-time search input
- [x] Search across: product `name`, `nameAr`, `nameFr`, `brand`
- [x] Clear search button (×)
- [x] Show "No results found" state

### 5.3 Product Card
- [x] Product image (with fallback placeholder on error)
- [x] Product name (display based on active language)
- [x] Brand name
- [x] Price in MAD (formatted: e.g. `120.00 MAD`)
- [x] Unit size label (e.g. "Case of 12")
- [x] Quantity selector (`-` / `+` buttons with input)
- [x] "Add to Cart" / quantity already in cart indicator
- [x] Accessible alt text on images

### 5.4 Product Grid
- [x] Responsive grid layout (1 col mobile → 2 col tablet → 3-4 col desktop)
- [x] Apply active category filter
- [x] Apply search query filter
- [x] Empty state when no products match

---

## PHASE 6 — Promotional Banners

### 6.1 Promotions Section
- [x] Horizontal scrollable banner row (or carousel)
- [x] `PromotionCard` component:
  - [x] Background color from `colorScheme`
  - [x] Title, subtitle, tag
  - [x] Optional image
  - [x] Responsive sizing
- [x] Render all active promotions from state
- [x] Hide section if no promotions exist

---

## PHASE 7 — Shopping Cart

### 7.1 Cart State Management
- [x] `CartContext` with provider
- [x] `useCart()` custom hook
- [x] Actions: `addItem`, `removeItem`, `updateQuantity`, `clearCart`
- [x] Derived values: `totalItems`, `totalPrice`
- [x] Persist cart to `sessionStorage` (session-scoped)

### 7.2 Cart Sidebar / Drawer
- [x] Slide-in panel from right (or left in RTL)
- [x] List of cart items with product name, quantity, line total
- [x] Quantity adjust (+/-) inline in cart
- [x] Remove item (×) button per line
- [x] Subtotal line
- [x] "Confirm via WhatsApp" CTA button
- [x] "Clear Cart" button
- [x] Empty cart state with message

### 7.3 Cart Item Row
- [x] Product name (in active language)
- [x] Unit price × quantity = line total
- [x] Quantity controls
- [x] Remove button

---

## PHASE 8 — WhatsApp Integration

### 8.1 Order Message Builder
- [x] `buildWhatsAppUrl(cart, products, language)` utility function
- [x] Message format:
  ```
  🛒 New Order - GROPRO
  ─────────────────────
  • [Product Name] x[Qty] — [Price] MAD
  • ...
  ─────────────────────
  TOTAL: [X] MAD
  ```
- [x] URL-encode the message for WhatsApp deep link
- [x] Construct `https://wa.me/{PHONE}?text={MESSAGE}` link
- [x] Read phone number from `.env` variable

### 8.2 Checkout Button
- [x] "Confirm Order via WhatsApp" button in cart
- [x] Opens WhatsApp link in new tab
- [x] Disabled when cart is empty (button hidden when empty)
- [ ] Show confirmation prompt before opening (optional)

---

## PHASE 9 — Admin Authentication

### 9.1 Admin Login
- [x] Admin icon in header triggers login modal
- [x] PIN/password input field (masked)
- [x] Validate against PIN stored in `.env`
- [x] Lock out after 5 failed attempts
- [x] Store admin session in `sessionStorage` (cleared on tab close)
- [x] Logout button in admin view

### 9.2 Admin Guard
- [x] `useAdmin()` hook returning `isAdmin` boolean
- [x] Admin-only UI elements conditionally rendered
- [x] Admin routes/views protected

---

## PHASE 10 — Admin Dashboard

### 10.1 Dashboard Layout
- [x] Full-page or modal admin view
- [x] Tab navigation: "Products" | "Promotions"
- [x] "Back to Store" / exit button
- [x] Logged-in admin indicator (logout button)

### 10.2 Product Management Tab
- [x] Products table/list with all fields visible
- [x] Search/filter within admin inventory list
- [x] **Add Product** form:
  - [x] Name (FR) input
  - [x] Name (AR) input
  - [x] Brand input
  - [x] Category selector (dropdown)
  - [x] Price (MAD) input (numeric)
  - [x] Unit size input
  - [x] Image URL input + preview
  - [x] Camera capture button (opens device camera)
  - [x] Description textarea
  - [x] Save / Cancel buttons
- [x] **Edit Product** (inline or modal):
  - [x] Same fields as Add form, pre-filled
  - [x] Save changes / Cancel
- [x] **Delete Product**:
  - [x] Confirmation dialog before deletion
  - [x] Remove from list on confirm

### 10.3 Promotion Management Tab
- [x] Promotions list with preview thumbnails
- [x] **Add Promotion** form:
  - [x] Title input
  - [x] Subtitle input
  - [x] Tag input (e.g. "NEW", "HOT DEAL")
  - [x] Image URL input OR camera capture
  - [x] Color theme selector (5 themes: Blue Ocean, Sunset Orange, Forest Green, Berry Purple, Midnight)
  - [x] Live preview of the card
  - [x] Save / Cancel
- [x] **Edit Promotion** (same form, pre-filled)
- [x] **Delete Promotion** with confirmation

### 10.4 Camera Integration
- [x] `CameraCapture` component using `getUserMedia` API
- [x] Request camera permission gracefully (show error if denied)
- [x] Live viewfinder preview
- [x] Capture button → snapshot to canvas → convert to data URL
- [x] Pass captured image back to product/promotion form
- [x] Cancel / retake option

---

## PHASE 11 — State Management (Global)

### 11.1 App-Level State
- [x] Products state (array, initialized from seed data)
- [x] Promotions state (array, initialized from seed data)
- [x] Cart state (via CartContext)
- [x] Language state (via LanguageContext)
- [x] Admin auth state (via AdminProvider)
- [x] UI state: cart open/closed, admin modal open/closed

### 11.2 State Persistence
- [x] Language preference → `localStorage`
- [x] Cart → `sessionStorage`
- [x] Admin session → `sessionStorage`
- [x] Products & promotions → `localStorage` for persistence between reloads

---

## PHASE 12 — Responsive Design & UX Polish

### 12.1 Mobile Responsiveness
- [x] Header collapses correctly on small screens
- [x] Category filter bar horizontally scrollable on mobile
- [x] Product grid switches to 1-column on mobile
- [x] Cart drawer full-width on mobile
- [x] Admin forms usable on mobile (large inputs, tap targets)
- [x] WhatsApp button prominent and easy to tap

### 12.2 Loading & Empty States
- [ ] Product image skeleton loader
- [x] "No products found" empty state with illustration/icon
- [x] "Cart is empty" state
- [x] "No promotions" graceful hide

### 12.3 Accessibility (a11y)
- [x] All interactive elements have `aria-label`
- [ ] Keyboard navigation works (tab, enter, escape)
- [ ] Color contrast meets WCAG AA minimum
- [ ] Focus trap inside modals/drawers
- [ ] Screen reader announcements for cart changes

### 12.4 UX Micro-interactions
- [x] Cart badge animates on item add (bounce)
- [x] "Add to Cart" button feedback (color transitions)
- [x] Smooth drawer open/close transitions (CSS transform)
- [x] Category chip active state transition
- [x] Hover states on all clickable elements

---

## PHASE 13 — Build, Testing & QA

### 13.1 Manual QA Checklist
- [ ] Test full customer flow: land → browse → search → filter → add to cart → checkout via WhatsApp
- [ ] Test language switch EN → AR → FR and back; verify RTL flip
- [ ] Test admin login with correct PIN
- [ ] Test admin login lockout after failed attempts
- [ ] Test add/edit/delete product in admin
- [ ] Test add/edit/delete promotion in admin
- [ ] Test camera capture on product image
- [ ] Test cart persistence (refresh page)
- [ ] Test on Chrome, Firefox, Safari (desktop)
- [ ] Test on Android Chrome, iOS Safari (mobile)
- [ ] Test in RTL mode (Arabic) on mobile

### 13.2 Cross-Browser & Cross-Device
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest, macOS + iOS)
- [ ] Edge (latest)
- [ ] Android Chrome

### 13.3 Performance
- [x] Images are lazy-loaded (`loading="lazy"`)
- [x] Bundle size checked via `vite build` (198kB gzip: 60kB)
- [x] No unused dependencies
- [ ] Debounced search does not freeze UI

---

## PHASE 14 — Deployment

### 14.1 Pre-Deployment
- [ ] Set all production `.env` variables (WhatsApp number, admin PIN hash)
- [x] Remove all `console.log` debug statements
- [x] Run `tsc --noEmit` to confirm zero TypeScript errors
- [x] Run `npm run build` successfully
- [ ] Test production build locally (`vite preview`)

### 14.2 Hosting
- [ ] Choose static host (Vercel / Netlify / Cloudflare Pages)
- [ ] Connect Git repository to host (CI/CD on push to `main`)
- [ ] Configure custom domain (if applicable)
- [ ] Enable HTTPS (auto on Vercel/Netlify)
- [ ] Set environment variables on host dashboard

### 14.3 Post-Deployment
- [ ] Smoke test live URL on desktop and mobile
- [ ] Verify WhatsApp link opens correctly with correct number
- [ ] Verify admin PIN works on production
- [ ] Share URL with client for review

---

## PHASE 15 — Future / Optional Enhancements
> Not required for MVP — track for v2+

- [ ] Migrate product/promotion data to a real database (Supabase / Firebase)
- [ ] Add stock quantity tracking per product
- [ ] Add order history log
- [ ] Add customer accounts / login
- [ ] Add PDF order export
- [ ] Add analytics dashboard (order volume, popular products)
- [ ] Add push/email notifications for new orders
- [ ] Add full payment gateway integration (CMI, PayZone Morocco)

---

## Progress Tracker

| Phase | Description                      | Status      |
|-------|----------------------------------|-------------|
| 1     | Project Setup & Configuration    | ✅ Done        |
| 2     | Types & Data Layer               | ✅ Done        |
| 3     | Internationalization (i18n)      | ✅ Done        |
| 4     | Core UI Components               | ✅ Done        |
| 5     | Product Catalog                  | ✅ Done        |
| 6     | Promotional Banners              | ✅ Done        |
| 7     | Shopping Cart                    | ✅ Done        |
| 8     | WhatsApp Integration             | ✅ Done        |
| 9     | Admin Authentication             | ✅ Done        |
| 10    | Admin Dashboard                  | ✅ Done        |
| 11    | Global State Management          | ✅ Done        |
| 12    | Responsive Design & UX Polish    | 🟡 In Progress |
| 13    | Build, Testing & QA              | 🟡 In Progress |
| 14    | Deployment                       | ⬜ Not Started |
| 15    | Future Enhancements (v2+)        | ⬜ Backlog    |
