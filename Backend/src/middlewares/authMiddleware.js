const jwt = require('jsonwebtoken');
const BlackListToken = require('../models/BlackListModel.js');


const authMiddleware = async (req, res, next) => {
    const token = req.cookies.jwt;
    if (!token) {
        return res.status(401).json({
            message: "Unauthorized,Please Login First!"
        })
    }
    const checkBlacklist = await BlackListToken.findOne({
        token: token
    })
    if (checkBlacklist) {
        return res.status(401).json({
            message: "Token is invalid, Please Login Again!"
        })
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        res.status(400).json({
            message: "Invalid Token"
        })
    }
}

module.exports = authMiddleware;
