const express = require('express');
const routes = express.Router();
const userHandler = require('../handlers/user_handler');

routes.post('/users',userHandler.createUser);
routes.get('/users',userHandler.getAllUsers);
routes.get('/users/:id',userHandler.getUserById);
routes.put('/users/:id',userHandler.updateUser);
routes.delete("/users/:id",userHandler.deleteUser);

module.exports = routes;



