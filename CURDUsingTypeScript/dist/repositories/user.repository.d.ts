import { IDoctor } from "../models/user.model";
import { FieldPacket } from "mysql2";
export declare const getAllDoctor: () => Promise<[import("mysql2").QueryResult, FieldPacket[]]>;
export declare const addDoctor: (doctor: IDoctor, profilePic: string) => Promise<[import("mysql2").QueryResult, FieldPacket[]]>;
export declare const deleteDoctorById: (doctorId: number) => Promise<[import("mysql2").QueryResult, FieldPacket[]]>;
export declare const getDoctorById: (doctorId: number) => Promise<[import("mysql2").QueryResult, FieldPacket[]]>;
export declare const updateDoctor: (doctor: IDoctor, doctorId: number) => Promise<[import("mysql2").QueryResult, FieldPacket[]]>;
//# sourceMappingURL=user.repository.d.ts.map