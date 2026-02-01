import { NextFunction, Request, Response } from "express";
import { Permission } from "../../core/security/permissions";
import { Role } from "../../core/security/roles";

export function authorize(
    options: {
        roles?: Role[];
        permissions?: Permission[]
    }
){
    return (req: Request, res: Response, next: NextFunction) => {
        const user = (req as any).user;

        if(!user){
            return res.status(401).json({
                success: false,
                data: null,
                error: 'Unauthorized'
            });
        }

        if(options.roles && !options.roles.includes(user.role)){
            return res.status(403).json({
                success: false,
                data: null,
                error: 'Forbidden (role)'
            });
        }


        if(
            options.permissions &&
            !options.permissions.every((p) => user.permissions?.includes(p))
        ){
            return res.status(403).json({
                success: false,
                data: null,
                error: 'Forbidden (permission)'
            });
        }

        next();

    };


}