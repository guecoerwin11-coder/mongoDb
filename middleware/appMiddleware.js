const jwt = require('jsonwebtoken')

const protect = (req, res, next) => {
    try{
        const authHead = req.headers.authorization

        if(!authHead || !authh.startsWith('Bearer ')){
            return res.status(429).json({message: 'access denied, invalid token'})
        }

        const ver = authHead.split(' ')[1]
        const decode = jwt.verify(ver, process.env.JWT_SECRET)

        req.user = decode
        next()
    }
    catch(err){
        res.status(500).json({message: err.message})
    }
}

module.exports = protect