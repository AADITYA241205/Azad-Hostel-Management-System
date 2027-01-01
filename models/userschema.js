const mongoose = require('mongoose')

let userschema = new mongoose.Schema({
    name: {
        type : String
    },
    email: {
        type : String
    },
    phnno: {
        type : Number
    },
    password:{
        type : String
    },
    role: {
        type : String
    }
})

module.exports = mongoose.model('users', userschema)