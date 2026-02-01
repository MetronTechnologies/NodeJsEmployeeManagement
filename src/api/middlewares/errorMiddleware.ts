import { Request, Response, NextFunction } from "express";
import logger from "../../core/infrastructure/logger";
import { ApiResponse } from "../../core/utils/ApiResponse";


export function errorHandler(
    err: any,
    req: Request,
    res: Response,
    _next: NextFunction
){
    logger.error({
        err, 
        path: req.originalUrl,
        method: req.method
    }, 'Unhandled error');

    const statusCode = err.status || 500;
    const message = err.message || 'Internal server error';

    res.status(statusCode).json(ApiResponse.error(message));
}



