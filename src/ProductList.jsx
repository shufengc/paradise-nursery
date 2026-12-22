import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import CartItem from './CartItem.jsx';
import { addItem, selectItemNames, selectTotalQuantity } from './CartSlice.jsx';
import './ProductList.css';

// Three categories, six plants in each, every plant with a thumbnail,
// a name and a price.
export const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      {
        name: 'Snake Plant',
        image: '/plants/snake-plant.svg',
        description: 'Takes low light and forgives a missed watering.',
        cost: 15,
      },
      {
        name: 'Spider Plant',
        image: '/plants/spider-plant.svg',
        description: 'Sends out runners you can pot into new plants.',
        cost: 12,
      },
      {
        name: 'Peace Lily',
        image: '/plants/peace-lily.svg',
        description: 'Droops when thirsty, so it tells you what it wants.',
        cost: 18,
      },
      {
        name: 'Boston Fern',
        image: '/plants/boston-fern.svg',
        description: 'Likes a humid corner such as a bathroom shelf.',
        cost: 20,
      },
      {
        name: 'Rubber Plant',
        image: '/plants/rubber-plant.svg',
        description: 'Broad glossy leaves that grow into a small tree.',
        cost: 22,
      },
      {
        name: 'Aloe Vera',
        image: '/plants/aloe-vera.svg',
        description: 'A succulent with a gel the leaves store for burns.',
        cost: 14,
      },
    ],
  },
  {
    category: 'Aromatic Plants',
    plants: [
      {
        name: 'Lavender',
        image: '/plants/lavender.svg',
        description: 'Scented spikes that dry well for a linen drawer.',
        cost: 16,
      },
      {
        name: 'Jasmine',
        image: '/plants/jasmine.svg',
        description: 'Night scented flowers on a climbing stem.',
        cost: 24,
      },
      {
        name: 'Rosemary',
        image: '/plants/rosemary.svg',
        description: 'A woody herb that wants the sunniest window.',
        cost: 13,
      },
      {
        name: 'Mint',
        image: '/plants/mint.svg',
        description: 'Fast growing and best kept in its own pot.',
        cost: 10,
      },
      {
        name: 'Lemon Balm',
        image: '/plants/lemon-balm.svg',
        description: 'Crushed leaves smell of lemon and make a tea.',
        cost: 11,
      },
      {
        name: 'Gardenia',
        image: '/plants/gardenia.svg',
        description: 'Heavy white blooms, happiest in bright shade.',
        cost: 26,
      },
    ],
  },
  {
    category: 'Low Maintenance Plants',
    plants: [
      {
        name: 'ZZ Plant',
        image: '/plants/zz-plant.svg',
        description: 'Stores water in its roots and tolerates neglect.',
        cost: 19,
      },
      {
        name: 'Pothos',
        image: '/plants/pothos.svg',
        description: 'Trails from a shelf and roots in a glass of water.',
        cost: 12,
      },
      {
        name: 'Cast Iron Plant',
        image: '/plants/cast-iron-plant.svg',
        description: 'Named for how hard it is to kill.',
        cost: 21,
      },
      {
        name: 'Chinese Evergreen',
        image: '/plants/chinese-evergreen.svg',
        description: 'Patterned leaves that hold colour in dim rooms.',
        cost: 17,
      },
      {
        name: 'Jade Plant',
        image: '/plants/jade-plant.svg',
        description: 'A thick stemmed succulent that lives for decades.',
        cost: 15,
      },
      {
        name: 'Philodendron',
        image: '/plants/philodendron.svg',
        description: 'Heart shaped leaves on a steady climbing vine.',
        cost: 14,
      },
    ],
  },
];

// The cart glyph in the navbar. The count beside it comes from the store.
function CartIcon({ count }) {
  return (
    <span className="cart-icon-wrap">
      <svg
        className="cart-icon"
        viewBox="0 0 24 24"
        width="26"
        height="26"
        aria-hidden="true"
      >
        <path
          d="M3 4h2.2l2.3 11.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.5L21 8H6.2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="10" cy="20" r="1.6" fill="currentColor" />
        <circle cx="17.5" cy="20" r="1.6" fill="currentColor" />
      </svg>
      <span className="cart-count" aria-label={`${count} items in cart`}>
        {count}
      </span>
    </span>
  );
}

function ProductList({ onHome }) {
  const [showCart, setShowCart] = useState(false);

  const dispatch = useDispatch();
  // Total number of plants in the cart, read straight from the store so the
  // navbar count moves the moment anything is added or removed.
  const totalQuantity = useSelector(selectTotalQuantity);
  // The names already in the cart, used to disable their Add to Cart buttons.
  const itemNames = useSelector(selectItemNames);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <div className="shop">
      {/* The navbar renders here, so it is on the product listing and on the
          cart page alike. */}
      <nav className="navbar">
        <div className="navbar-brand">
          <img
            className="navbar-logo"
            src="/plants/peace-lily.svg"
            alt=""
            aria-hidden="true"
          />
          <div>
            <h1 className="navbar-title">Paradise Nursery</h1>
            <p className="navbar-tagline">Where Green Meets Serenity</p>
          </div>
        </div>

        <ul className="navbar-links">
          <li>
            <button type="button" className="nav-link" onClick={onHome}>
              Home
            </button>
          </li>
          <li>
            <button
              type="button"
              className="nav-link"
              onClick={() => setShowCart(false)}
            >
              Plants
            </button>
          </li>
          <li>
            <button
              type="button"
              className="nav-link nav-link-cart"
              onClick={() => setShowCart(true)}
            >
              <CartIcon count={totalQuantity} />
              <span>Cart</span>
            </button>
          </li>
        </ul>
      </nav>

      {showCart ? (
        <CartItem onContinueShopping={() => setShowCart(false)} />
      ) : (
        <main className="catalogue">
          {plantsArray.map((group) => (
            <section className="category" key={group.category}>
              <h2 className="category-heading">{group.category}</h2>

              <div className="plant-grid">
                {group.plants.map((plant) => {
                  const inCart = itemNames.includes(plant.name);
                  return (
                    <article className="plant-card" key={plant.name}>
                      <img
                        className="plant-thumbnail"
                        src={plant.image}
                        alt={plant.name}
                      />
                      <h3 className="plant-name">{plant.name}</h3>
                      <p className="plant-description">{plant.description}</p>
                      <p className="plant-cost">${plant.cost.toFixed(2)}</p>

                      <button
                        type="button"
                        className="add-to-cart-button"
                        onClick={() => handleAddToCart(plant)}
                        disabled={inCart}
                      >
                        {inCart ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </main>
      )}
    </div>
  );
}

export default ProductList;
