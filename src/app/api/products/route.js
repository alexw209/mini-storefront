export async function GET() {
  const products = [
    { id: 'p1', name: 'Gaming Laptop', price: 1200, category: 'Electronics', stock: 5 },
    { id: 'p2', name: 'Wireless Mouse', price: 45, category: 'Electronics', stock: 12 },
    { id: 'p3', name: 'Mechanical Keyboard', price: 89, category: 'Electronics', stock: 8 },
    { id: 'p4', name: 'Office Desk', price: 350, category: 'Furniture', stock: 0 },
    { id: 'p5', name: 'Ergonomic Chair', price: 280, category: 'Furniture', stock: 6 },
    { id: 'p6', name: 'Bookshelf', price: 120, category: 'Furniture', stock: 4 },
    { id: 'p7', name: 'Running Shoes', price: 95, category: 'Sports', stock: 15 },
    { id: 'p8', name: 'Yoga Mat', price: 35, category: 'Sports', stock: 20 },
    { id: 'p9', name: 'Dumbbell Set', price: 150, category: 'Sports', stock: 0 },
    { id: 'p10', name: '4K Monitor', price: 450, category: 'Electronics', stock: 7 },
    { id: 'p11', name: 'Standing Desk', price: 520, category: 'Furniture', stock: 2 },
    { id: 'p12', name: 'Tennis Racket', price: 180, category: 'Sports', stock: 9 }
  ];
  
  return Response.json(products);
}