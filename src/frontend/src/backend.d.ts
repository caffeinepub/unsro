import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface Registration {
    name: string;
    email: string;
    serviceInterest: string;
    message: string;
    timestamp: Time;
    phone: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAllRegistrations(): Promise<Array<Registration>>;
    getCallerUserRole(): Promise<UserRole>;
    getRegistration(user: Principal): Promise<Registration | null>;
    getRegistrationsByName(): Promise<Array<Registration>>;
    isCallerAdmin(): Promise<boolean>;
    submitRegistration(name: string, email: string, phone: string, serviceInterest: string, message: string): Promise<void>;
}
