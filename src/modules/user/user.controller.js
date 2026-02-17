import { Router } from "express";
import { profile, deleteUser,getUserData } from "./user.service.js"; 
import { auth } from "./../../middleware/auth.middleware.js"; 
import { successResponse } from "./../../common/utils/response/success.response.js";

const router = Router(); 


router.patch("/", auth, async (req, res, next) => {
    const result = await profile(req);
    return successResponse({ res, status: 200, data: { user: result } });
});

// DELETE /users
router.delete("/", auth, async (req, res, next) => {
    await deleteUser(req);
    return successResponse({ 
        res, 
        status: 200, 
        message: "User deleted successfully" 
    });
});


// GET /users
router.get("/", auth, async (req, res, next) => {
    const user = await getUserData(req);
    return successResponse({ res, status: 200, data: { user } });
});
export default router;