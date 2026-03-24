const { Router } = require('express');
const { Product } = require('../models');
const logger = require('../config/logger');

const router = Router();

// GET /api/products — get all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.findAll();
    return res.json(products);
  } catch (error) {
    logger.error('Failed to fetch products', { error: error.message });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/products/:id — get product by id
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    return res.json(product);
  } catch (error) {
    logger.error('Failed to fetch product', { error: error.message });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/products — create a new product
router.post('/', async (req, res) => {
  try {
    const { name, description, price, stock } = req.body;
    const product = await Product.create({ name, description, price, stock });
    logger.info('Product created', { productId: product.id });
    return res.status(201).json(product);
  } catch (error) {
    logger.error('Failed to create product', { error: error.message });
    return res.status(400).json({ error: error.message });
  }
});

// PUT /api/products/:id — update a product
router.put('/:id', async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    const { name, description, price, stock } = req.body;
    await product.update({ name, description, price, stock });
    logger.info('Product updated', { productId: product.id });
    return res.json(product);
  } catch (error) {
    logger.error('Failed to update product', { error: error.message });
    return res.status(400).json({ error: error.message });
  }
});

// DELETE /api/products/:id — delete a product
router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    await product.destroy();
    logger.info('Product deleted', { productId: req.params.id });
    return res.status(204).send();
  } catch (error) {
    logger.error('Failed to delete product', { error: error.message });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
