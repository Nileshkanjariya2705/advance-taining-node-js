import Jwt from "jsonwebtoken";
import { ILogin } from "../models/user.model";
export declare const getJWT: (payload: ILogin) => {
    accessToken: string;
    refereshToken: string;
};
export declare const verifyJWT: (token: string) => string | Jwt.JwtPayload | undefined;
export declare const decodeToken: (token: string) => string | Jwt.JwtPayload | null;
//# sourceMappingURL=jwt.d.ts.map