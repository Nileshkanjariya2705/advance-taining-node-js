import jwt from 'jsonwebtoken';
import { ILogin } from '../models/user.model';
export declare const generateToken: (payLoad: ILogin) => Promise<string | undefined>;
export declare const verifyToken: (token: string) => Promise<string | jwt.JwtPayload | undefined>;
//# sourceMappingURL=jwt.d.ts.map