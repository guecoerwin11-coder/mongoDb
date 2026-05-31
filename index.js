require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const connectDB = require('./configs/database');

const app = express()

app.use(express.json())

connectDB();
const routeApp = require('./routes/app')
app.use('/app', routeApp)

const authRoute = require('./routes/authRoute')
app.use('/authRoute', authRoute)


const PORT = process.env.PORT

app.listen(PORT, () => {
    console.log(`server running on: http://localhost:${PORT}`)
})