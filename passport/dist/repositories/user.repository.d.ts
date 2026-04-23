import { IUser } from "../models/user.model";
export declare const getAllUser: () => Promise<IUser[]>;
export declare const findMail: (email: string) => Promise<IUser[]>;
export declare const saveUser: (user: IUser) => Promise<void>;
//# sourceMappingURL=user.repository.d.ts.map