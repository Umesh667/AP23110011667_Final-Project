const express = require('express');
const routes = express.Router();
const userHandler = require('../handlers/user_handler');

routes.post('/', userHandler.createUser);
routes.get('/', userHandler.getAllUsers);
routes.get('/:id', userHandler.getUserById);
routes.put('/:id', userHandler.updateUser);
routes.delete('/:id', userHandler.deleteUser);

module.exports = routes;



