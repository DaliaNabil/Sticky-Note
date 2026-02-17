import { Schema, model } from "mongoose";
import mongoose from "mongoose";

const userSchema = new Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        minLength: [3, 'Name must be at least 3 characters'],
        maxLength: [20, 'Name is too long']
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        min: 18, 
        max: 60
    },
    phone: {
        type: String,
        required: true
    }
}, { timestamps: true });

export const UserModel = model("User", userSchema);