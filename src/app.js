const express = require('express');
const userRoutes = require('./routes/user_route');
const productRoutes = require('./routes/product_route');
const orderRoutes = require('./routes/order_route');

const app = express();
app.use(express.json());
app.use('/users',userRoutes);
app.use('/products', productRoutes);
app.use('/orders', orderRoutes);

module.exports = app;
