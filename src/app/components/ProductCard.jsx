'use client';

export default function ProductCard({ product, onAddToCart }) {
  const isOutOfStock = product.stock === 0;

  return (
    <div className="product-card">
      <h3 className="product-name">{product.name}</h3>
      <p className="product-category">{product.category}</p>
      <p className="product-price">${product.price}</p>
      <p className="product-stock">
        Stock: <span className={product.stock < 5 ? 'stock-low' : 'stock-good'}>{product.stock}</span>
      </p>
      {isOutOfStock ? (
        <button disabled className="btn btn-disabled">
          Out of Stock
        </button>
      ) : (
        <button onClick={() => onAddToCart(product)} className="btn btn-primary">
          Add to Cart
        </button>
      )}
    </div>
  );
}