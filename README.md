# Arika

Three Next.js portals for Arika Travels, built with GSAP animations and Lenis smooth scrolling.

| Folder | Portal | Signed-in user |
| --- | --- | --- |
| `arika-supervision` | Supervision portal (CBOS): overview, control tower, approvals, sales, operations, finance, suppliers, reports | Ayush Srivastava · Platform Admin |
| `arika-employee-portal` | Employee portal: home, book travel, my trips, my requests, expenses, visa & documents | Priya Nair · Sales Manager |
| `corporate-design` | Corporate admin portal: dashboard, approvals, travel policy, travellers, bookings, cost centres, invoices & credit, reports, profile, settings, help | Rahul Shah · Travel Admin |

All data is sample data; there is no backend yet.

## Run a portal

```bash
cd corporate-design      # or arika-supervision / arika-employee-portal
npm install
npm run dev              # development, http://localhost:3000
npm run build && npm start   # production build (fastest page loads)
```

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · GSAP + @gsap/react · Lenis · lucide-react
