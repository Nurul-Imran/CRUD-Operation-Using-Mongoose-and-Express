const User = require('../models/usersModel');

// Create User
const createUser = async(req, res, next) => {
    try {
        const user = await User.create(req.body);
        res.status(201).json({
            success: true,
            message: "User Created",
            user
        })
    } catch (error) {
        error.status(400);
        next(error);
    }
};

// Get All Users
const getAllUsers = async(req, res, next) => {
    try {
        const users = await User.find();
        if( users.length === 0 ) {
            const error = new Error('Users is Empty');
            return next(error);
        }
        res.status(200).json({
            success: true,
            message: "Get All Users",
            users
        })
    } catch (error) {
        error.status(400);
        next(error);
    }
};

// Get Single User
const getUser = async(req, res, next) => {
    try {
        const id = req.params.id;
        const user = await User.findOne({_id: id});
        if (!user) {
            const error = new Error('Invalid Id');
            error.status = 404;
            return next(error);
        }
        res.status(200).json({
            success: true,
            message: "Get User",
            user
        })
    } catch (error) {
        error.status(400);
        next(error);
    }
}

// Delete Route
const deleteUser = async(req, res, next) => {
    try {
        const id  = req.params.id;
        const result = await User.deleteOne({_id: id});
        if (result.deletedCount === 0) { 
            const error = new Error('Invalid Id. No user deleted.');
            error.status = 404;
            return next(error);
        }
        res.status(200).json({
            success: true,
            message: "User Deleted",
        })
    } catch (error) {
        error.status(400);
        next(error);
    }
};

// Update User
const updateUser = async(req, res, next) => {
    try {
        const { username, email, age } = req.body;

        const updatedUser = await User.findByIdAndUpdate(req.params.id, {$set: {username, email, age}}, {new: true, runValidators: true});

        if (!updatedUser) {
            const error = new Error('Invalid Id, No User Updated');
            error.status = 404;
            return next(error);
        }

        res.status(200).json({
            success: true,
            message: "User Updated",
            updatedUser
        })
        
    } catch (error) {
        error.status = 400;
        next(error);
    }
}

module.exports = {
    createUser,
    getAllUsers,
    getUser,
    deleteUser,
    updateUser
}