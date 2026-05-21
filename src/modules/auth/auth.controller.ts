import { Request } from "express";
import { Response } from "express";
import { NextFunction} from "express";

import { registerSchema } from "./auth.validation";
import { loginSchema } from "./auth.validation";
import { loginService, registerService } from "./auth.service";

export const registerController = async (
    req: Request,
    res: Response,
    next:  NextFunction
) => {
    try {
        const validatedData = registerSchema.parse(req.body);
        const result = await registerService(validatedData);

        res.status(201).json({
            success: true,
            message: "User registered sucessfully",
            data: result 
        });

    } catch (error) {
         next(error);
    }
}

export const loginController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const validatedData = loginSchema.parse(req.body);

    const result = await loginService(
      validatedData.email,
      validatedData.password
    );

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: result
    });
  } catch (error) {
    next(error);
  }
};