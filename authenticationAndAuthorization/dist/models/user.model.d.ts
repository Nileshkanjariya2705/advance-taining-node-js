export interface IUser {
    userId?: number;
    userName: string;
    userEmail: string;
    userPassword: string;
    confirmPassword?: string;
    userRole: string;
    isEnable?: boolean;
    isOnline?: boolean;
    lockTime?: string;
    failAttempt?: number;
    resetToken?: string;
}
export interface ILogin {
    userEmail: string;
    userPassword: string;
    rememberMe?: boolean;
    userRole?: string;
    userCaptcha?: string;
}
export interface IActivity {
    ActivityId: number;
    userId: number;
    loginTime: string;
}
//# sourceMappingURL=user.model.d.ts.map