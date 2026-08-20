const jwt = require('jsonwebtoken')

const jwtMiddleware = (req,res,next) =>{
    console.log('Inside Jwt middleware');

    const token = req.headers.authorization.slice(7)
    console.log(token);
    try{
        const jwtVerification = jwt.verify(token,process.env.jwtKey)
        console.log(jwtVerification);
        req.payload = jwtVerification.userMail
        next()

    }
    catch(err){
        res.status(401).json("Aunthentication Error",err)

    }
    
}
module.exports = jwtMiddleware