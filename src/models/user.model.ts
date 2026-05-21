import mongoose from "mongoose";

export enum UserRole {
    ADMIN = "admin",
    MANAGER = "manager",
    EMPLOYEE = "employee"
}

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },

    role: {
        type: String,
        enum: Object.values(UserRole),
        default: UserRole.EMPLOYEE
    }
}, {
    timestamps: true
});

export const User = mongoose.model("User", userSchema);