import { NextFunction, Request, Response } from "express";
import jwt from 'jsonwebtoken';
import { env } from "../../config/env";

export function authMiddleware(req: Request, res: Response, next: NextFunction){
    const authHeader = req.headers.authorization;

    if(!authHeader || !authHeader.startsWith('Bearer ')){
        return res.status(401).json({
            success: false,
            data: null,
            error: 'Unauthorized'
        });
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, env.jwt.accessSecret);
        (req as any).user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            data: null,
            error: 'Invalid or expired token'
        });
    }


}