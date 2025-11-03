'use client';

export default function StatusMessage({ loading, error, isEmpty }) {
  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
        <p className="text-red-800 font-semibold">Error: {error}</p>
        <p className="text-red-600 text-sm mt-2">Please try again later.</p>
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
        <p className="text-yellow-800 font-semibold">No products found</p>
        <p className="text-yellow-600 text-sm mt-2">Try adjusting your filters.</p>
      </div>
    );
  }

  return null;
}