const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller'); //import file here
const { validateCreateUser, validateUpdateUser } = require('../middleweres/validateUser.middleware');
//Post
router.post('/', validateCreateUser, userController.createUser); // POST aaye to create user chalao

//GET
router.get('/',  userController.getUsers);
router.get('/:id', userController.getUserById);

// UPDATE
router.put('/:id', validateUpdateUser, userController.updateUser);

//DELETE
router.delete('/:id',userController.deleteUser);

module.exports = router;

