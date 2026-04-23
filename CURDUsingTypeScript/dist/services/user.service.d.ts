import { IDoctor } from '../models/user.model';
export declare const fetchDoctor: () => Promise<[import("mysql2").QueryResult, import("mysql2").FieldPacket[]]>;
export declare const addDoctor: (doctor: IDoctor, profilePIC: string) => Promise<[import("mysql2").QueryResult, import("mysql2").FieldPacket[]]>;
export declare const deleteDoctorById: (id: number) => Promise<[import("mysql2").QueryResult, import("mysql2").FieldPacket[]]>;
export declare const getDoctorById: (doctorId: number) => Promise<[import("mysql2").QueryResult, import("mysql2").FieldPacket[]]>;
export declare const updateDoctor: (doctor: IDoctor, doctorId: number) => Promise<[import("mysql2").QueryResult, import("mysql2").FieldPacket[]]>;
//# sourceMappingURL=user.service.d.ts.map