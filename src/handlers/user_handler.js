const userService = require('../services/user_service');

const createUser = async (req,res) => {
    try {
          const result = await userService.createUser(req.body);
          res.status(201).json({
            sucess: true,
            data: result
          });
    } catch (error) {
        res.status(400).json({
            sucess: false,
            message: error.message});
    }
};

const getAllUsers = async (req,res) => {
    try {
        const users = await userService.getAllUsers();
        res.status(200).json({
            sucess: true,
            data: users
        });
    } catch (error) {
        res.status(500).json({
            sucess: false,
            message: error.message
        });
    }
};

const getUserById = async (req,res) => {
    try {
        const user = await userService.getUserById(req.params.id);
        res.status(200).json({
            sucess: true,
            data: user
        });
    } catch (error) {
        res.status(500).json({
            sucess: false,  
            message: error.message  

        });
    }
};

const updateUser = async (req,res) => {
    try {
        const user = await userService.updateUser(req.params.id,req.body);
        res.status(200).json({
            sucess: true,
            data: user
        });
    }   
catch (error) {
        res.status(500).json({
            sucess: false,
            message: error.message
        });
    }           

};

const deleteUser = async (req,res) => { 
    try {
        const user = await userService.deleteUser(req.params.id);
        res.status(200).json({
            sucess: true,
            data: user
        });
    }       
catch (error) {
        res.status(500).json({
            sucess: false,
            message: error.message
        });
    }   
};
module.exports = {
    createUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
};  




