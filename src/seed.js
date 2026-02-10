const db = require('./database');

const sampleOrders = [
  { customer_name: 'John Doe', product: 'Laptop', quantity: 1, amount: 1299.99, status: 'completed', order_date: '2026-01-15' },
  { customer_name: 'Jane Smith', product: 'Smartphone', quantity: 2, amount: 1599.98, status: 'processing', order_date: '2026-01-20' },
  { customer_name: 'Bob Johnson', product: 'Headphones', quantity: 3, amount: 299.97, status: 'pending', order_date: '2026-01-25' },
  { customer_name: 'Alice Williams', product: 'Tablet', quantity: 1, amount: 799.99, status: 'completed', order_date: '2026-01-28' },
  { customer_name: 'Charlie Brown', product: 'Monitor', quantity: 2, amount: 899.98, status: 'cancelled', order_date: '2026-02-01' },
  { customer_name: 'Diana Prince', product: 'Keyboard', quantity: 4, amount: 399.96, status: 'completed', order_date: '2026-02-03' },
  { customer_name: 'Eve Davis', product: 'Mouse', quantity: 5, amount: 149.95, status: 'processing', order_date: '2026-02-05' },
  { customer_name: 'Frank Miller', product: 'Webcam', quantity: 1, amount: 159.99, status: 'pending', order_date: '2026-02-07' },
  { customer_name: 'Grace Lee', product: 'SSD 1TB', quantity: 2, amount: 299.98, status: 'completed', order_date: '2026-02-08' },
  { customer_name: 'Henry Wilson', product: 'RAM 16GB', quantity: 3, amount: 449.97, status: 'processing', order_date: '2026-02-09' }
];

function seedDatabase() {
  console.log('Starting database seeding...');
  
  db.run('DELETE FROM orders', (err) => {
    if (err) {
      console.error('Error clearing orders:', err.message);
      return;
    }
    console.log('Cleared existing orders');
    
    const insertQuery = `
      INSERT INTO orders (customer_name, product, quantity, amount, status, order_date)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    
    let completed = 0;
    sampleOrders.forEach((order) => {
      db.run(
        insertQuery,
        [order.customer_name, order.product, order.quantity, order.amount, order.status, order.order_date],
        (err) => {
          if (err) {
            console.error('Error inserting order:', err.message);
          } else {
            completed++;
            if (completed === sampleOrders.length) {
              console.log(`✅ Successfully seeded ${completed} orders`);
              db.close();
              process.exit(0);
            }
          }
        }
      );
    });
  });
}

setTimeout(() => {
  seedDatabase();
}, 1000);
