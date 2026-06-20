const express = require('express');
const routes = express.Router();

const productHandler =
require('../handlers/product_handler');

routes.post('/', productHandler.createProduct);
routes.get('/', productHandler.getAllProducts);
routes.get('/:id', productHandler.getProductById);
routes.put('/:id', productHandler.updateProduct);
routes.delete('/:id', productHandler.deleteProduct);

module.exports = routes;