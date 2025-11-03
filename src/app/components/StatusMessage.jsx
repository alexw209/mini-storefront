'use client';

export default function StatusMessage({ loading, error, isEmpty }) {
  if (loading) {
    return (
      <div className="status-message loading">
        <div className="spinner"></div>
        <p>Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="status-message error">
        <p className="error-title">Error: {error}</p>
        <p className="error-subtitle">Please try again later.</p>
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="status-message empty">
        <p className="empty-title">No products found</p>
        <p className="empty-subtitle">Try adjusting your filters.</p>
      </div>
    );
  }

  return null;
}