import jwt from 'jsonwebtoken';
import { UnauthorizedException } from './../common/utils/response/errorresponse.js';

export const auth = async (req, res, next) => {
    try {
        const { token } = req.headers; 
        if (!token) {
            throw UnauthorizedException({ message: "Token is required" });
        }

        const decoded = jwt.verify(token, 'secret_key_assignment');
        
        req.userId = decoded.id; 
        
        next();
    } catch (error) {
        return res.status(401).json({ message: "Invalid or Expired Token", error: error.message });
    }
};