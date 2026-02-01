import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { NextFunction, Request, Response } from "express";
import { ApiResponse } from "../../core/utils/ApiResponse";

export function validationMiddleware(type: any) {
    return async (req: Request, res: Response, next: NextFunction) => {
        const dtoObject = plainToInstance(type, req.body);
        const errors = await validate(
            dtoObject,
            {
                whitelist: true,
                forbidNonWhitelisted: true
            }
        );
        if (errors.length > 0) {
            const messages = errors
                .map(
                    err => Object
                        .values(err.constraints || {})
                        .join(', ')
                )
                .join('; ');
            return res.status(400).json(ApiResponse.error(messages));
        }
        req.body = dtoObject;
        next();
    };
}