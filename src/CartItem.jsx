import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
  removeItem,
  selectTotalAmount,
  selectTotalQuantity,
  updateQuantity,
} from './CartSlice.jsx';
import './CartItem.css';

function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch();
  // Checkout is not built yet, so the button sets this notice instead.
  const [checkoutMessage, setCheckoutMessage] = useState('');

  const cartItems = useSelector((state) => state.cart.items);
  // Total cost of the whole cart.
  const totalAmount = useSelector(selectTotalAmount);
  // Total number of plants, counting quantities.
  const totalQuantity = useSelector(selectTotalQuantity);

  // Total cost for one plant: its unit price times how many are in the cart.
  const itemSubtotal = (item) => item.cost * item.quantity;

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  // Going below one drops the row, which the reducer handles.
  const handleDecrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  const handleCheckout = () => {
    setCheckoutMessage('Coming Soon');
  };

  if (cartItems.length === 0) {
    return (
      <main className="cart">
        <h2 className="cart-heading">Your Cart</h2>
        <p className="cart-empty">Your cart is empty. Pick a plant to begin.</p>
        <button
          type="button"
          className="continue-button"
          onClick={onContinueShopping}
        >
          Continue Shopping
        </button>
      </main>
    );
  }

  return (
    <main className="cart">
      <h2 className="cart-heading">Your Cart</h2>

      {/* Total cart amount, and how many plants it covers. */}
      <p className="cart-total">
        Total Cart Amount: <strong>${totalAmount.toFixed(2)}</strong>
      </p>
      <p className="cart-count-line">
        {totalQuantity} {totalQuantity === 1 ? 'plant' : 'plants'} in the cart
      </p>

      <ul className="cart-list">
        {cartItems.map((item) => (
          <li className="cart-row" key={item.name}>
            <img className="cart-thumbnail" src={item.image} alt={item.name} />

            <div className="cart-details">
              <h3 className="cart-item-name">{item.name}</h3>
              {/* Unit price of this plant. */}
              <p className="cart-unit-cost">
                Unit price: ${item.cost.toFixed(2)}
              </p>

              <div className="quantity-controls">
                <button
                  type="button"
                  className="quantity-button"
                  onClick={() => handleDecrement(item)}
                  aria-label={`Decrease the quantity of ${item.name}`}
                >
                  &minus;
                </button>

                <span className="quantity-value">{item.quantity}</span>

                <button
                  type="button"
                  className="quantity-button"
                  onClick={() => handleIncrement(item)}
                  aria-label={`Increase the quantity of ${item.name}`}
                >
                  +
                </button>
              </div>
            </div>

            <div className="cart-row-end">
              {/* Total cost for this plant. */}
              <p className="cart-subtotal">
                ${itemSubtotal(item).toFixed(2)}
              </p>

              <button
                type="button"
                className="delete-button"
                onClick={() => handleRemove(item)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="cart-actions">
        <button
          type="button"
          className="continue-button"
          onClick={onContinueShopping}
        >
          Continue Shopping
        </button>

        <button
          type="button"
          className="checkout-button"
          onClick={handleCheckout}
        >
          Checkout
        </button>
      </div>

      {checkoutMessage && (
        <p className="checkout-message" role="status">
          {checkoutMessage}
        </p>
      )}
    </main>
  );
}

export default CartItem;
