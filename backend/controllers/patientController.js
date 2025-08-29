// import Schema of table patient in DB using patientModel

const patientModel = require('../models/patientModel')
const mongoose = require('mongoose')

// GET all Patients

const getPatients = async (req, res) => {
    const patient = await patientModel.find({}).sort({ createdAt: -1 })
    res.status(200).json(patient)
}

// GET a single Patient

const getPatient = async (req, res) => {
    const { id } = req.params

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ message: 'Patient not found ID is Incorrect' })
    }
    const patient = await patientModel.findById(id)
    if (!patient) {
        return res.status(404).json({ message: 'Patient not found' })
    }
    res.status(200).json(patient)
}

// CREATE a new Patient

const createPatient = async (req, res) => {

    const { fname, lname, age, email, phone } = req.body

    let emptyfiled = []
    if (!fname) {
        emptyfiled.push('first name')

    }
    if (!lname) {
        emptyfiled.push('last name')

    }
    if (!age) {
        emptyfiled.push('age')

    }
    if (!email) {
        emptyfiled.push('email')

    }
    if (!phone) {
        emptyfiled.push('phone')


    }
    if (emptyfiled.length > 0) {
        return res.status(400).json({ error: 'Please fill in the following fields', emptyfiled })
    }

    // add doc to db

    try {
        const patient = await patientModel.create({ fname, lname, age, email, phone })
        res.status(200).json(patient)

    } catch (error) {
        res.status(400).json({ error: error.message })
        console.log('Error From server ADD DATA ' + error.message)
    }
}

// DELETE a single Patient

const deletePatient = async (req, res) => {
    const { id } = req.params
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ message: 'Patient not found ID is Incorrect' })
    }
    const patient = await patientModel.findByIdAndDelete({ _id: id })

    if (!patient) {
        return res.status(404).json({ message: 'Patient not found' })
    }

    res.status(200).json(patient)

}
const updatePatient = async (req, res) => {
    const { id } = req.params

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ message: 'Patient not found ID is Incorrect' })
    }

    const patient = await patientModel.findByIdAndUpdate({ _id: id }, {
        ...req.body
    })

    if (!patient) {
        return res.status(404).json({ message: 'Patient not found' })
    }

    res.status(200).json(patient)

}

// UPDATE a  Patient

module.exports = {
    getPatients,
    getPatient,
    createPatient,
    deletePatient,
    updatePatient
}