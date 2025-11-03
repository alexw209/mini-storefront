'use client';

export default function CartSummary({ cart, onDecrement, onReset }) {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Shopping Cart</h2>
        <p className="text-gray-500">Your cart is empty</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Shopping Cart</h2>
      <div className="space-y-3 mb-4">
        {cart.map((item) => (
          <div key={item.id} className="flex justify-between items-center border-b pb-2">
            <div className="flex-1">
              <p className="font-semibold text-gray-800">{item.name}</p>
              <p className="text-sm text-gray-500">
                ${item.price} x {item.quantity}
              </p>
            </div>
            <button
              onClick={() => onDecrement(item.id)}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition-colors"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
      <div className="border-t pt-4">
        <div className="flex justify-between items-center mb-2">
          <span className="font-semibold text-gray-700">Total Items:</span>
          <span className="font-bold text-gray-900">{totalItems}</span>
        </div>
        <div className="flex justify-between items-center mb-4">
          <span className="font-semibold text-gray-700">Total Price:</span>
          <span className="font-bold text-2xl text-blue-600">${totalPrice.toFixed(2)}</span>
        </div>
        <button
          onClick={onReset}
          className="w-full bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
        >
          Clear Cart
        </button>
      </div>
    </div>
  );
}