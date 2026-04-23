import { Request, Response } from 'express';
import 'express-session';
declare module 'express-session' {
    interface SessionData {
        captchaText: string;
    }
}
export declare const addUser: (req: Request, res: Response) => Promise<void>;
export declare const updateUser: (req: Request, res: Response) => Promise<void>;
export declare const deleteUser: (req: Request, res: Response) => Promise<void>;
export declare const getUserById: (req: Request, res: Response) => Promise<void>;
export declare const getAllUser: (req: Request, res: Response) => Promise<void>;
export declare const isEmailExist: (req: Request, res: Response) => Promise<true | undefined>;
export declare const login: (req: Request, res: Response) => Promise<void>;
export declare const getAllActivity: (req: Request, res: Response) => Promise<void>;
export declare const resetPasswordToken: (req: Request, res: Response) => Promise<void>;
export declare const checkToken: (req: Request, res: Response) => Promise<void>;
export declare const setPassword: (req: Request, res: Response) => Promise<void>;
export declare const generateCaptcha: (req: Request, res: Response) => void;
//# sourceMappingURL=user.controller.d.ts.map