const User = require('../model/user')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')


const register = async (req, res) => {
    try{
        const {name, email, password} = req.body;

    if(!name || !email || !password){
        return res.status(400).json({message: 'all fields are require'})
    }

    const existEmail = await User.findOne({ email })
    if(existEmail){
        return res.status(400).json({message: 'email is already existed'})
    }

    const salt = await bcrypt.genSalt(10) //this generate a 10 random characters
    const hashedPass = await bcrypt.hash(password, salt) //this password hash with mixing the salt var to combine

    const user = await User.create({ // this will create and save a register form
        name, 
        email,
        password: hashedPass
    })

    res.status(201).json({
        message: 'registered successfully',
        user: {
            id: user._id,
            name: user.name,
            email: user.email
        }
    })
    }
    catch(err){
        res.status(500).json({message: err.message})
    }
}

const login = async (req, res) => {
    try{
        const { email, password} = req.body

        if(!email || !password){ // this if the text field is empty and login
            return res.status(400).json({message: 'email and password is required'})
        }

        const user = await User.findOne({ email }) //check the email of registered in the database
        if(!user){
            return res.status(401).json({message: 'Invalid credentials '})
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
            return res.status(401).json({message: "Invalid credentials"})
        }

        const token = jwt.sign(
            {id: user._id, name: user.name},
            process.env.JWT_SECRET,
            {expiresIn: '10d'}
        )

        res.status(200).json({
            message: 'login Successfully',
            token
        })
    }catch(err){
        res.status(500).json({message: err.message})
    }
}

module.exports = {
    register,
    login
}