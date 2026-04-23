import { IUser } from '../models/user.model';
export declare const getAllUser: () => Promise<IUser[]>;
export declare const findMail: (email: string) => Promise<IUser[]>;
export declare const addUser: (user: IUser) => Promise<void>;
//# sourceMappingURL=user.service.d.ts.map