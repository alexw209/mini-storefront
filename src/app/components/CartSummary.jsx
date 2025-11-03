'use client';

export default function CartSummary({ cart, onDecrement, onReset }) {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="cart-summary">
        <h2 className="cart-title">Shopping Cart</h2>
        <p className="cart-empty">Your cart is empty</p>
      </div>
    );
  }

  return (
    <div className="cart-summary">
      <h2 className="cart-title">Shopping Cart</h2>
      <div className="cart-items">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <div className="cart-item-info">
              <p className="cart-item-name">{item.name}</p>
              <p className="cart-item-details">
                ${item.price} x {item.quantity}
              </p>
            </div>
            <button
              onClick={() => onDecrement(item.id)}
              className="btn btn-remove"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
      <div className="cart-totals">
        <div className="cart-total-row">
          <span>Total Items:</span>
          <span className="cart-total-value">{totalItems}</span>
        </div>
        <div className="cart-total-row">
          <span>Total Price:</span>
          <span className="cart-total-price">${totalPrice.toFixed(2)}</span>
        </div>
        <button onClick={onReset} className="btn btn-secondary">
          Clear Cart
        </button>
      </div>
    </div>
  );
}