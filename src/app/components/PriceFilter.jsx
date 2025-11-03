'use client';

export default function PriceFilter({ maxPrice, onMaxPriceChange }) {
  return (
    <div className="filter-group">
      <label className="filter-label">Max Price: ${maxPrice}</label>
      <input
        type="range"
        min="0"
        max="1500"
        step="50"
        value={maxPrice}
        onChange={(e) => onMaxPriceChange(Number(e.target.value))}
        className="filter-range"
      />
      <div className="range-labels">
        <span>$0</span>
        <span>$1500</span>
      </div>
    </div>
  );
}