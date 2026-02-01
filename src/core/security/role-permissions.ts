import { Permission } from "./permissions";
import { Role } from "./roles";

export const RolePermissions: Record<Role, Permission[]> = {

    [Role.ADMIN]: Object.values(Permission),

    [Role.HR]: [
        Permission.EMPLOYEE_CREATE,
        Permission.EMPLOYEE_UPDATE,
        Permission.EMPLOYEE_VIEW
    ],

    [Role.EMPLOYEE]: [
        Permission.EMPLOYEE_VIEW
    ]

}