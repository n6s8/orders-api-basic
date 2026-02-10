const request = require('supertest');
const app = require('../src/server');
const db = require('../src/database');

// ============================================================================
// AI-GENERATED: Comprehensive test suite for pagination and filtering
// ============================================================================

describe('Orders API - Complete Test Suite', () => {
  
  // Clean up after tests
  afterAll((done) => {
    db.close();
    done();
  });

  // ========================================================================
  // EXISTING TESTS (from basic version)
  // ========================================================================
  
  describe('GET /health', () => {
    test('should return health status', async () => {
      const response = await request(app).get('/health');
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('status', 'OK');
      expect(response.body).toHaveProperty('timestamp');
    });
  });

  describe('POST /api/orders', () => {
    test('should create a new order', async () => {
      const newOrder = {
        customer_name: 'Test User',
        product: 'Test Product',
        quantity: 1,
        amount: 99.99,
        status: 'pending',
        order_date: '2026-02-10'
      };

      const response = await request(app)
        .post('/api/orders')
        .send(newOrder);

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('id');
      expect(response.body.customer_name).toBe('Test User');
      expect(response.body.message).toBe('Order created successfully');
    });

    test('should reject order with missing fields', async () => {
      const invalidOrder = {
        customer_name: 'Test User',
        product: 'Test Product'
      };

      const response = await request(app)
        .post('/api/orders')
        .send(invalidOrder);

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
    });
  });

  // ========================================================================
  // AI-GENERATED: PAGINATION TESTS
  // ========================================================================
  
  describe('Pagination - GET /api/orders', () => {
    
    // AI-GENERATED: Test default pagination
    test('should return default pagination (page=1, limit=10)', async () => {
      const response = await request(app).get('/api/orders');
      
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('data');
      expect(response.body).toHaveProperty('pagination');
      expect(response.body.pagination.page).toBe(1);
      expect(response.body.pagination.limit).toBe(10);
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    // AI-GENERATED: Test custom pagination
    test('should handle custom page and limit parameters', async () => {
      const response = await request(app).get('/api/orders?page=2&limit=5');
      
      expect(response.status).toBe(200);
      expect(response.body.pagination.page).toBe(2);
      expect(response.body.pagination.limit).toBe(5);
      expect(response.body.data.length).toBeLessThanOrEqual(5);
    });

    // AI-GENERATED: Test limit max validation
    test('should enforce max limit of 100', async () => {
      const response = await request(app).get('/api/orders?limit=200');
      
      expect(response.status).toBe(200);
      expect(response.body.pagination.limit).toBe(100);
    });

    // MANUAL ADD: Test invalid page number
    test('should reject invalid page number (page < 1)', async () => {
      const response = await request(app).get('/api/orders?page=0');
      
      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
    });

    // AI-GENERATED: Test pagination metadata
    test('should include correct pagination metadata', async () => {
      const response = await request(app).get('/api/orders?page=1&limit=5');
      
      expect(response.body.pagination).toHaveProperty('totalOrders');
      expect(response.body.pagination).toHaveProperty('totalPages');
      expect(response.body.pagination).toHaveProperty('hasNextPage');
      expect(response.body.pagination).toHaveProperty('hasPreviousPage');
      expect(response.body.pagination.hasPreviousPage).toBe(false);
    });
  });

  // ========================================================================
  // AI-GENERATED: FILTERING TESTS
  // ========================================================================
  
  describe('Filtering - GET /api/orders', () => {
    
    // AI-GENERATED: Test status filter
    test('should filter by status', async () => {
      const response = await request(app).get('/api/orders?status=completed');
      
      expect(response.status).toBe(200);
      expect(response.body.data.every(order => order.status === 'completed')).toBe(true);
    });

    // MANUAL ADD: Test invalid status filter
    test('should reject invalid status value', async () => {
      const response = await request(app).get('/api/orders?status=invalid');
      
      expect(response.status).toBe(400);
      expect(response.body.error).toContain('Invalid status value');
    });

    // AI-GENERATED: Test amount range filter
    test('should filter by amount range', async () => {
      const response = await request(app).get('/api/orders?minAmount=500&maxAmount=1500');
      
      expect(response.status).toBe(200);
      response.body.data.forEach(order => {
        expect(order.amount).toBeGreaterThanOrEqual(500);
        expect(order.amount).toBeLessThanOrEqual(1500);
      });
    });

    // MANUAL ADD: Test invalid amount values
    test('should reject invalid minAmount', async () => {
      const response = await request(app).get('/api/orders?minAmount=invalid');
      
      expect(response.status).toBe(400);
      expect(response.body.error).toContain('Invalid minAmount value');
    });

    // AI-GENERATED: Test date range filter
    test('should filter by date range', async () => {
      const response = await request(app).get('/api/orders?startDate=2026-01-01&endDate=2026-01-31');
      
      expect(response.status).toBe(200);
      response.body.data.forEach(order => {
        expect(order.order_date >= '2026-01-01').toBe(true);
        expect(order.order_date <= '2026-01-31').toBe(true);
      });
    });

    // AI-GENERATED: Test invalid date format
    test('should reject invalid date format', async () => {
      const response = await request(app).get('/api/orders?startDate=01-01-2026');
      
      expect(response.status).toBe(400);
      expect(response.body.error).toContain('Invalid startDate format');
    });

    // AI-GENERATED: Test combined filters with pagination
    test('should handle combined filters and pagination', async () => {
      const response = await request(app).get('/api/orders?status=processing&minAmount=100&page=1&limit=5');
      
      expect(response.status).toBe(200);
      expect(response.body.data.every(order => order.status === 'processing')).toBe(true);
      expect(response.body.data.every(order => order.amount >= 100)).toBe(true);
      expect(response.body.pagination.limit).toBe(5);
    });
  });

  // ========================================================================
  // AI-GENERATED: EDGE CASES
  // ========================================================================
  
  describe('Edge Cases', () => {
    
    // AI-GENERATED: Test empty results
    test('should handle filters that return no results', async () => {
      const response = await request(app).get('/api/orders?status=completed&minAmount=999999');
      
      expect(response.status).toBe(200);
      expect(response.body.data).toEqual([]);
      expect(response.body.pagination.totalOrders).toBe(0);
    });

    // AI-GENERATED: Test page beyond available pages
    test('should return empty data for page beyond total pages', async () => {
      const response = await request(app).get('/api/orders?page=9999');
      
      expect(response.status).toBe(200);
      expect(response.body.data).toEqual([]);
    });
  });

});

// ============================================================================
// END AI-GENERATED TEST SUITE
// Total: 15 tests
// AI-Generated: 12 tests
// Manual Additions: 3 tests (invalid page, invalid status, invalid amount)
// ============================================================================