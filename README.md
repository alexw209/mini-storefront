# Mini Storefront

## 🚀 Setup Instructions

2. Install dependencies:
npm install

3. Run the server:
npm run dev

4. Open http://localhost:3000

## Project Requirements Checklist

### Components & JSX
- All components use proper JSX syntax
- Components are reusable and well-structured
- Proper component hierarchy and composition

### Lists & Keys
- ProductList maps products using stable `key={product.id}`
- CategoryFilter options use `key={cat}`
- CartSummary items use `key={item.id}`

### Props & Callbacks
- Parent → Child: Product data, filters, cart data
- Child → Parent: `onAddToCart`, `onCategoryChange`, `onMaxPriceChange`, `onDecrement`, `onReset`

### State Management
- `useState` for products, loading, error, filters, and cart
- Immutable state updates using spread operators and map/filter

### Controlled Inputs
- CategoryFilter: Controlled select input
- PriceFilter: Controlled range input

### Conditional Rendering
- StatusMessage shows loading spinner, error message, or empty state
- ProductCard disables button and shows "Out of Stock" when stock is 0
- CartSummary shows "empty cart" message when cart is empty

### Effects & Cleanup
- `useEffect` fetches products on mount
- `useEffect` simulates stock updates with `setInterval`
- Cleanup function clears interval on unmount

### Lifting State
- All shared state (filters, cart) managed in `Catalog.jsx`
- State passed down as props and updated via callbacks

### Client vs Server Components
- `page.jsx` is a Server Component (no 'use client')
- All interactive components in `components/` use `'use client'`

### API Routes
- `src/app/api/products/route.js` returns JSON with 12 products across 3 categories

### Tailwind UI Styling
- All components styled with Tailwind utility classes
- Responsive design (mobile, tablet, desktop)
- Hover effects and transitions

## Features

- **Product Browsing**: View 12 products across 3 categories
- **Filtering**: Filter by category and maximum price
- **Shopping Cart**: Add items, adjust quantities, view totals
- **Stock Management**: Real-time stock updates every 5 seconds
- **Status Messages**: Loading, error, and empty state handling
- **Responsive Design**: Works on all screen sizes

## File Structure

src/
 ├── app/
 │   ├── page.jsx              // Server Component
 │   ├── api/
 │   │   └── products/route.js // API route returning JSON
 │   └── components/
 │       ├── Catalog.jsx
 │       ├── ProductList.jsx
 │       ├── ProductCard.jsx
 │       ├── CategoryFilter.jsx
 │       ├── PriceFilter.jsx
 │       ├── CartSummary.jsx
 │       └── StatusMessage.jsx