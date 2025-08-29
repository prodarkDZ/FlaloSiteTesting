require('dotenv').config()

const express = require('express') // [1] create express 
const mongoose = require('mongoose')
//[7] local import 
const patientRoutes = require('./routes/patients')

// [2] express app and port
const app = express()
// [6] middleware
app.use(express.json())

app.use((req, res, next) => {
    //console.log(req.path, req.method)
    next()
})

// [4] routes for testing 
/*
app.get('/', (req, res) => {
    res.json({ msg: 'welcome to the app' })
})
*/

// [8] use patients routers 

app.use('/api/patients', patientRoutes)

// [9] connecte to DB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('connected to DB')
        // [3] lisent server app throw the port
        // [5] creation a file .env fort put port number for secrity
        app.listen(process.env.PORT, () => {
            console.log(`****** server is running on port ${process.env.PORT} ******** `)
        })
    })
    .catch((err) => {
        console.log("can't connected to DB ----->   " + err)
    })


