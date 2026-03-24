const { Router } = require('express');
const { Order } = require('../models');
const logger = require('../config/logger');

const router = Router();

// GET /api/orders — get all orders
router.get('/', async (req, res) => {
  try {
    const orders = await Order.findAll();
    return res.json(orders);
  } catch (error) {
    logger.error('Failed to fetch orders', { error: error.message });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/orders/:id — get order by id
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    return res.json(order);
  } catch (error) {
    logger.error('Failed to fetch order', { error: error.message });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/orders — create a new order
router.post('/', async (req, res) => {
  try {
    const { customerName, customerEmail, totalPrice, status } = req.body;
    const order = await Order.create({ customerName, customerEmail, totalPrice, status });
    logger.info('Order created', { orderId: order.id });
    return res.status(201).json(order);
  } catch (error) {
    logger.error('Failed to create order', { error: error.message });
    return res.status(400).json({ error: error.message });
  }
});

// PUT /api/orders/:id — update order status
router.put('/:id', async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    const { status, customerName, customerEmail, totalPrice } = req.body;
    await order.update({ status, customerName, customerEmail, totalPrice });
    logger.info('Order updated', { orderId: order.id });
    return res.json(order);
  } catch (error) {
    logger.error('Failed to update order', { error: error.message });
    return res.status(400).json({ error: error.message });
  }
});

module.exports = router;
