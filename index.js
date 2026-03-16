require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')

const app = express()

app.use(express.json())

mongoose.connect(process.env.MONGODB_URI, {
    tls: true,
    tlsAllowInvalidCertificates: true
})
.then(() => console.log('Connected t0 MongoDb'))
.catch((err) => console.log('connection failde', err))

const routeApp = require('./routes/app')
app.use('/app', routeApp)

const authRoute = require('./routes/authRoute')
app.use('/authRoute', authRoute)


const PORT = process.env.PORT

app.listen(PORT, ()=> {
    console.log(`server running on: http://localhost:${PORT}`)
})