const Joi = require('joi');
const mngoose = require('mongoose');

const User = mongoose.model('User', new mongoose.Schema({
    firstName: {
        type: String,
        required:true,
        minLength: 2,
        maxLength: 60
    },

    lastName: {
        type: String,
        required:true,
        minLength: 2,
        maxLength: 60
    },

    email: {
        type: String,
        required: true,
        minLength: 5,
        maxLength: 255,
        unique: true
    },

    password: {
        type: String,
        required: true,
        minLength:5,
        maxLength: 1024 //Longer length for hashing
    }
}));

function validateUser(user) {
    const schema = {
        firstName: Joi.string().min(2).max(60).required(),
        lastName: Joi.string().min(2).max(60).required(),
        email: Joi.string().min(5).max(255).required().email(),
        password: Joi.string().min(5).max(255 ).required()
    };

    return Joi.validate(user, schema);
}

exports.User = User;
exports.validate = validateUser;