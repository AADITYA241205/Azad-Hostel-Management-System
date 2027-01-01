const mongoose = require('mongoose')

let hostelschema = new mongoose.Schema({
    name: {
        type : String
    },
    email: {
        type : String
    },
    password: {
        type : String
    },
    rector: {
        type : Number
    }
})

module.exports = mongoose.model('hostels',hostelschema)