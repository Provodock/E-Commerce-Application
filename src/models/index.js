const sequelize = require('../config/database');
const Product = require('./Product');
const Order = require('./Order');

// Define associations
Order.belongsToMany(Product, { through: 'OrderProducts', as: 'products' });
Product.belongsToMany(Order, { through: 'OrderProducts', as: 'orders' });

module.exports = {
  sequelize,
  Product,
  Order,
};
