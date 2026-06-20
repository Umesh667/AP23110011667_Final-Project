const express = require('express');
const routes = express.Router();

const orderHandler =
require('../handlers/order_handler');

routes.post('/', orderHandler.createOrder);
routes.get('/', orderHandler.getAllOrders);
routes.get('/:id', orderHandler.getOrderById);
routes.put('/:id', orderHandler.updateOrder);
routes.delete('/:id', orderHandler.deleteOrder);

module.exports = routes;