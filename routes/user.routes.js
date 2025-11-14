const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');

//rouoting standar REST API
router.get('/', userController.getAllUsers);      //get all
router.get('/:id', userController.getUserById);   //search by id
router.post('/', userController.createUser);      //create
router.put('/:id', userController.updateUser);    //update
router.delete('/:id', userController.deleteUser); //delete

module.exports = router;