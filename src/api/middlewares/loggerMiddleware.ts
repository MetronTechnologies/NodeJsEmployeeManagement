import { Request, Response, NextFunction } from "express";
import logger from "../../core/infrastructure/logger";
import { randomUUID } from "crypto";

export function requestLogger(req: Request, res: Response, next: NextFunction){
    const requestId = randomUUID();
    req.headers['x-request-id'] = requestId;
    const start = Date.now();
    res.on('finish', () => {
        const duration = Date.now() - start;
        logger.info({
            requestId,
            method: req.method,
            path: req.originalUrl,
            status: res.statusCode,
            duration: `${duration}ms`
        }, 'HTTP request completed');
    });

    next();
}




