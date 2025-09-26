const express = require('express');
const router = express.Router();

// Local Module
const usersValidators = require('../validators/usersValidator');
const validationHanlder = require('../middlewares/validationHandler');
const { createUser, getAllUsers, getUser, deleteUser, updateUser } = require('../controllers/usersController');

// Create User Route
router.post('/', usersValidators, validationHanlder, createUser );

// Get All User Route
router.get('/', getAllUsers);

// Get Single User By Id
router.get('/:id', getUser);

// Delete User
router.delete('/:id', deleteUser);

// Update User
router.patch('/:id', usersValidators, validationHanlder, updateUser);


module.exports = router;