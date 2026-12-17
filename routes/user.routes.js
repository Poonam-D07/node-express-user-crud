const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller'); //import file here

//Post
router.post('/', userController.createUser); // POST aaye to create user chalao

//GET
router.get('/', userController.getUsers);
router.get('/:id', userController.getUserById);

// UPDATE
router.put('/:id', userController.updateUser);

//DELETE
router.delete('/:id',userController.deleteUser);

module.exports = router;

