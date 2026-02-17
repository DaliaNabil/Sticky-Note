import { Router } from 'express';
import { signup, login } from './auth.service.js'; 
import { successResponse } from './../../common/utils/response/success.response.js';

const router = Router(); 

router.post("/signup", async (req, res, next) => {
    const account = await signup(req.body);
    return successResponse({ res, status: 201, data: { account } });
});

router.post("/login", async (req, res, next) => {
    const result = await login(req.body); 
    
    return successResponse({ 
        res, 
        status: 200, 
        data: { 
            account: result.user, 
            token: result.token 
        } 
    });
});

export default router;