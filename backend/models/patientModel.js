const mongoose = require('mongoose')

const Schema = mongoose.Schema

const patientSchema = new Schema({
    fname: {
        type: String,
        required: true
    },
    lname: {
        type: String,
        required: true
    }
    ,
    age: {
        type: Number,
        required: true
    }
    ,
    email: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    }
}, { timestamps: true })

module.exports = mongoose.model('patient', patientSchema)  //export the model