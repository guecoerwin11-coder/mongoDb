const express = require('express')
const router = express.Router()
const validate = require('../middleware/validate')
const{
    register,
    login
} = require('../controllers/authCon')
const {registerSchema, loginSchema} = require('../schema/auth')

router.post('/register', validate(registerSchema), register)
router.post('/login',validate(loginSchema),  login)

module.exports = router