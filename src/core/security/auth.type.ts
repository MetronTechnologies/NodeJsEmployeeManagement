import { Permission } from "./permissions";
import { Role } from "./roles";

export interface AuthUser {
    sub: string;
    email: string;
    role: Role,
    permissions: Permission[];
}