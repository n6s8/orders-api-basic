const express = require('express');
const db = require('./database');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString() 
  });
});

// ============================================================================
// AI-GENERATED: GET all orders with PAGINATION and FILTERING
// ============================================================================
app.get('/api/orders', (req, res) => {
  // AI-GENERATED: Parse pagination parameters
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  
  // MANUAL FIX: Added max limit validation for security
  const maxLimit = 100;
  const validatedLimit = Math.min(limit, maxLimit);
  
  // AI-GENERATED: Calculate offset
  const offset = (page - 1) * validatedLimit;
  
  // AI-GENERATED: Parse filter parameters
  const { status, minAmount, maxAmount, startDate, endDate } = req.query;
  
  // AI-GENERATED: Build WHERE clause dynamically
  const conditions = [];
  const params = [];
  
  if (status) {
    // MANUAL FIX: Added validation for status values
    const validStatuses = ['pending', 'processing', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status value' });
    }
    conditions.push('status = ?');
    params.push(status);
  }
  
  if (minAmount) {
    // MANUAL FIX: Added number validation
    const min = parseFloat(minAmount);
    if (isNaN(min) || min < 0) {
      return res.status(400).json({ error: 'Invalid minAmount value' });
    }
    conditions.push('amount >= ?');
    params.push(min);
  }
  
  if (maxAmount) {
    // MANUAL FIX: Added number validation
    const max = parseFloat(maxAmount);
    if (isNaN(max) || max < 0) {
      return res.status(400).json({ error: 'Invalid maxAmount value' });
    }
    conditions.push('amount <= ?');
    params.push(max);
  }
  
  if (startDate) {
    // MANUAL FIX: Added date format validation
    if (!/^\d{4}-\d{2}-\d{2}$/.test(startDate)) {
      return res.status(400).json({ error: 'Invalid startDate format. Use YYYY-MM-DD' });
    }
    conditions.push('order_date >= ?');
    params.push(startDate);
  }
  
  if (endDate) {
    // MANUAL FIX: Added date format validation
    if (!/^\d{4}-\d{2}-\d{2}$/.test(endDate)) {
      return res.status(400).json({ error: 'Invalid endDate format. Use YYYY-MM-DD' });
    }
    conditions.push('order_date <= ?');
    params.push(endDate);
  }
  
  // AI-GENERATED: Construct WHERE clause
  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  
  // AI-GENERATED: Count total orders for pagination metadata
  const countQuery = `SELECT COUNT(*) as total FROM orders ${whereClause}`;
  
  db.get(countQuery, params, (err, countResult) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    const totalOrders = countResult.total;
    const totalPages = Math.ceil(totalOrders / validatedLimit);
    
    // MANUAL FIX: Added validation for page out of bounds
    if (page < 1) {
      return res.status(400).json({ error: 'Page must be >= 1' });
    }
    
    // AI-GENERATED: Fetch paginated results
    const dataQuery = `
      SELECT * FROM orders 
      ${whereClause}
      ORDER BY created_at DESC
      LIMIT ? OFFSET ?
    `;
    
    const dataParams = [...params, validatedLimit, offset];
    
    db.all(dataQuery, dataParams, (err, rows) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      
      // AI-GENERATED: Build response with pagination metadata
      res.json({
        data: rows,
        pagination: {
          page: page,
          limit: validatedLimit,
          totalOrders: totalOrders,
          totalPages: totalPages,
          hasNextPage: page < totalPages,
          hasPreviousPage: page > 1
        }
      });
    });
  });
});
// ============================================================================
// END AI-GENERATED SECTION
// ============================================================================

// GET order by ID
app.get('/api/orders/:id', (req, res) => {
  const { id } = req.params;
  
  db.get('SELECT * FROM orders WHERE id = ?', [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(row);
  });
});

// CREATE new order
app.post('/api/orders', (req, res) => {
  const { customer_name, product, quantity, amount, status, order_date } = req.body;
  
  // Basic validation
  if (!customer_name || !product || !quantity || !amount || !status || !order_date) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  
  const validStatuses = ['pending', 'processing', 'completed', 'cancelled'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: 'Invalid status value' });
  }
  
  const query = `
    INSERT INTO orders (customer_name, product, quantity, amount, status, order_date)
    VALUES (?, ?, ?, ?, ?, ?)
  `;
  
  db.run(query, [customer_name, product, quantity, amount, status, order_date], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({
      id: this.lastID,
      customer_name,
      product,
      quantity,
      amount,
      status,
      order_date,
      message: 'Order created successfully'
    });
  });
});

// UPDATE order
app.put('/api/orders/:id', (req, res) => {
  const { id } = req.params;
  const { customer_name, product, quantity, amount, status, order_date } = req.body;
  
  // Build update query dynamically
  const updates = [];
  const values = [];
  
  if (customer_name !== undefined) {
    updates.push('customer_name = ?');
    values.push(customer_name);
  }
  if (product !== undefined) {
    updates.push('product = ?');
    values.push(product);
  }
  if (quantity !== undefined) {
    updates.push('quantity = ?');
    values.push(quantity);
  }
  if (amount !== undefined) {
    updates.push('amount = ?');
    values.push(amount);
  }
  if (status !== undefined) {
    const validStatuses = ['pending', 'processing', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status value' });
    }
    updates.push('status = ?');
    values.push(status);
  }
  if (order_date !== undefined) {
    updates.push('order_date = ?');
    values.push(order_date);
  }
  
  if (updates.length === 0) {
    return res.status(400).json({ error: 'No fields to update' });
  }
  
  values.push(id);
  const query = `UPDATE orders SET ${updates.join(', ')} WHERE id = ?`;
  
  db.run(query, values, function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json({ message: 'Order updated successfully', id: parseInt(id) });
  });
});

// DELETE order
app.delete('/api/orders/:id', (req, res) => {
  const { id } = req.params;
  
  db.run('DELETE FROM orders WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json({ message: 'Order deleted successfully', id: parseInt(id) });
  });
});

// Start server
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

module.exports = app;