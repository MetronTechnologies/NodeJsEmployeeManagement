import jwt, { JwtPayload, SignOptions } from 'jsonwebtoken';
import { env } from '../../config/env';



const accessTokenOptions: SignOptions = {
    expiresIn: env.jwt.accessExpiresIn as SignOptions['expiresIn']
};

const refreshTokenOptions: SignOptions = {
    expiresIn: env.jwt.refreshExpiresIn as SignOptions['expiresIn']
};

export function generateAccessToken(payload: object) {
    return jwt.sign(
        payload,
        env.jwt.accessSecret, 
        accessTokenOptions
    );
}



export function generateRefreshToken(payload: object): string{
    return jwt.sign(
        payload,
        env.jwt.refreshSecret,
        refreshTokenOptions
    );
}


export function verifyAccessToken(token: string){
    return jwt.verify(token, env.jwt.accessSecret);
}











