import { UserModel } from './../../DB/model/user.model.js';
import { ConflictException, UnauthorizedException  } from './../../common/utils/response/errorresponse.js';
import jwt from 'jsonwebtoken';

export const signup = async (inputs) => {
    const { name, password, email, phone, age } = inputs;

    const checkUserExist = await UserModel.findOne({ email });
    if (checkUserExist) {
        throw  ConflictException('Email already exists'); 
    }

    const user = await UserModel.create({
        name,
        password,
        email,
        phone,
        age
    });

    return user;
};




export const login = async (inputs) => {
    const { password, email } = inputs;

    const user = await UserModel.findOne({ email, password });
    
    if (!user) {
        throw UnauthorizedException({ message: 'Invalid email or password' }); 
    }

    const token = jwt.sign(
        { id: user._id }, 
        'secret_key_assignment', 
        { expiresIn: '1h' }   
    );

  
    return { user, token }; 
};