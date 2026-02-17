import { UserModel } from './../../DB/model/user.model.js';
import { ConflictException } from './../../common/utils/response/errorresponse.js';

export const profile = async (req) => {
    const { name, email, phone, age } = req.body;
    const userId = req.userId; 

    if (email) {
        const emailExist = await UserModel.findOne({ email, _id: { $ne: userId } });
        if (emailExist) {
            throw ConflictException({ message: "Email already exists" });
        }
    }


    const updatedUser = await UserModel.findByIdAndUpdate(
        userId,
        { name, email, phone, age },
        { new: true }
    );

    return updatedUser;
};

export const deleteUser = async (req) => {
    const userId = req.userId; 

    const user = await UserModel.findByIdAndDelete(userId);
    
    return user;
};

export const getUserData = async (req) => {
    const userId = req.userId; 

    const user = await UserModel.findById(userId);
    
    return user;
};