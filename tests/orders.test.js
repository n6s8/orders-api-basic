const request = require('supertest');
const app = require('../src/server');
const db = require('../src/database');

describe('Orders API - Basic Tests', () => {
  
  afterAll((done) => {
    db.close();
    done();
  });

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

  describe('GET /api/orders', () => {
    test('should return all orders', async () => {
      const response = await request(app).get('/api/orders');
      
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });
  });

});
