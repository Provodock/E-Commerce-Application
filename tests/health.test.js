const createApp = require('../src/app');
const { sequelize, Product } = require('../src/models');

// Use SQLite in-memory for tests
jest.mock('../src/config/database', () => {
  const { Sequelize } = require('sequelize');
  return new Sequelize('sqlite::memory:', { logging: false });
});

let app;

beforeAll(async () => {
  // Re-import models so they attach to the mocked sequelize
  const db = require('../src/config/database');
  await db.sync({ force: true });
  app = createApp();
});

afterAll(async () => {
  const db = require('../src/config/database');
  await db.close();
});

describe('GET /health', () => {
  const request = require('supertest');

  it('should return 200 when database is connected', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('status', 'healthy');
    expect(res.body).toHaveProperty('database', 'connected');
    expect(res.body).toHaveProperty('timestamp');
  });
});

describe('Products API', () => {
  const request = require('supertest');

  it('GET /api/products should return empty array initially', async () => {
    const res = await request(app).get('/api/products');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it('POST /api/products should create a product', async () => {
    const res = await request(app)
      .post('/api/products')
      .send({ name: 'Test Product', price: 29.99, stock: 10, description: 'A test product' });
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.name).toBe('Test Product');
  });

  it('GET /api/products/:id should return a product', async () => {
    const res = await request(app).get('/api/products/1');
    expect(res.status).toBe(200);
    expect(res.body.name).toBe('Test Product');
  });

  it('PUT /api/products/:id should update a product', async () => {
    const res = await request(app)
      .put('/api/products/1')
      .send({ name: 'Updated Product', price: 39.99, stock: 5 });
    expect(res.status).toBe(200);
    expect(res.body.name).toBe('Updated Product');
  });

  it('DELETE /api/products/:id should delete a product', async () => {
    const res = await request(app).delete('/api/products/1');
    expect(res.status).toBe(204);
  });

  it('GET /api/products/:id should return 404 for deleted product', async () => {
    const res = await request(app).get('/api/products/1');
    expect(res.status).toBe(404);
  });
});
