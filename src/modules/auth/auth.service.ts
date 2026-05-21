import { createUser, findUserByEmail } from "./auth.repository";
import { hashPassword } from "../../utils/hashPassword";
import { comparePassword } from "../../utils/comparePassword";
import { generateToken } from "../../utils/generateToken";
import { string } from "zod";

export const registerService = async (data: any) => {
    const existingUser = await findUserByEmail(data.email)

    if (existingUser) {
        throw new Error("User already exists")
    }

    const hashedPassword = await hashPassword(data.password)

    const user = await createUser({
        ...data,
        password: hashedPassword 
    });

    const token = generateToken(user.id, user.role);

    return {
        user,
        token
    }
}


export const loginService = async (
    email: string,
    password: string

) => {
    const user = await findUserByEmail(email);

    if(!user) {
        throw new Error("Invalid credentials")

    }

    const isPasswordValid = await comparePassword(password, user.password);

    if(!isPasswordValid) {
        throw new Error("Invalid credentails")
    }

    const token = generateToken(user.id, user.role);
    return {
        user,
        token
    }
}