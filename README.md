# Paradise Nursery Shopping Application

A shopping cart application for an online plant shop called Paradise Nursery. It is the final project of the IBM course `Developing Front-End Apps with React`.

## Project details

| Item | Value |
|---|---|
| Project name | Paradise Nursery Shopping Application |
| Company name | Paradise Nursery |
| Tagline | Where Green Meets Serenity |
| Framework | React 19 with Vite |
| State management | Redux Toolkit with React Redux |
| Catalogue size | 18 plants in 3 categories |

## What the application does

A visitor lands on a page that carries the company name, a short description of the shop and a `Get Started` button. The button opens the product listing.

The listing groups 18 houseplants into three categories. Each card shows a thumbnail, a name, a short description and a price. Every card has an `Add to Cart` button. Pressing it puts the plant in the cart, disables that button and raises the count on the cart icon in the navbar.

The navbar sits on the product listing and on the cart page. It carries links for Home, Plants and Cart, and the cart icon shows how many plants are in the cart at that moment.

The cart page lists every plant that was added. Each row shows a thumbnail, a name and a unit price. Buttons raise and lower the quantity, and a delete button removes the row. The page shows the total cost for each plant and the total amount of the whole cart. A checkout button reports that checkout is coming soon. A continue shopping button returns to the product listing.

## Categories

| Category | Plants |
|---|---|
| Air Purifying Plants | Snake Plant, Spider Plant, Peace Lily, Boston Fern, Rubber Plant, Aloe Vera |
| Aromatic Plants | Lavender, Jasmine, Rosemary, Mint, Lemon Balm, Gardenia |
| Low Maintenance Plants | ZZ Plant, Pothos, Cast Iron Plant, Chinese Evergreen, Jade Plant, Philodendron |

## Source files

| File | Holds |
|---|---|
| `src/App.jsx` | The landing page with the company name and the Get Started button |
| `src/App.css` | The landing page styles, including its background image |
| `src/AboutUs.jsx` | The company description shown on the landing page |
| `src/ProductList.jsx` | The catalogue, the navbar and the cart icon |
| `src/CartItem.jsx` | The shopping cart page |
| `src/CartSlice.jsx` | The Redux slice holding the cart state |
| `src/store.js` | The Redux store |

## Running it

```bash
npm install
npm run dev
```

The dev server prints a local address. Open it in a browser.

```bash
npm run build
npm run preview
```

## Assets

The plant thumbnails and the landing page background are SVG files in `public/`. The application serves its own artwork, so no image depends on an outside host.
