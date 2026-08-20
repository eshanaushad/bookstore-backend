const jwt = require('jsonwebtoken')

const adminJwtMiddleware = (req, res, next) => {
    console.log('Inside JWT Middleware');
    // find token
    const token = req.headers.authorization.slice(7)
    console.log(token);
    try {
        const jwtVerification = jwt.verify(token, process.env.jwtKey)
        console.log(jwtVerification);
        req.payload = jwtVerification.userMail
        req.role = jwtVerification.role
        if (jwtVerification.role == 'BookStoreAdmin') {
            next()

        }
        else {
            res.status(401).json("Unauthorized User", err)
        }

    }
    catch (err) {
        res.status(401).json("Aunthentication Error", err)

    }
}
module.exports = adminJwtMiddleware