'use client';

export default function ProductCard({ product, onAddToCart }) {
  const isOutOfStock = product.stock === 0;

  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
      <h3 className="font-bold text-lg text-gray-800 mb-2">{product.name}</h3>
      <p className="text-sm text-gray-500 mb-2">{product.category}</p>
      <p className="text-2xl font-bold text-blue-600 mb-2">${product.price}</p>
      <p className="text-sm text-gray-600 mb-4">
        Stock: <span className={product.stock < 5 ? 'text-orange-600 font-semibold' : 'text-green-600'}>{product.stock}</span>
      </p>
      {isOutOfStock ? (
        <button
          disabled
          className="w-full bg-gray-300 text-gray-500 font-semibold py-2 px-4 rounded-lg cursor-not-allowed"
        >
          Out of Stock
        </button>
      ) : (
        <button
          onClick={() => onAddToCart(product)}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
        >
          Add to Cart
        </button>
      )}
    </div>
  );
}