import 'dotenv/config';

function required(name: string): string {
    const value = process.env[name];
    if (!value) {
        throw new Error(`Missing required environment variables: ${name}`);
    }
    return value;
}


function toNumber(name: string): number {
    const value = Number(required(name));
    if (Number.isNaN(value)) {
        throw new Error(`Environment variable ${name} must be a number`);
    }
    return value;
}



function toBoolean(name: string): boolean {
    return process.env[name] === 'true';
}


export const env = {
    nodeEnv: process.env.NODE_ENV ?? 'development',
    port: toNumber('PORT'),
    db: {
        host: required('DB_HOST'),
        port: toNumber('DB_PORT'),
        username: required('DB_USERNAME'),
        password: required('DB_PASSWORD'),
        name: required('DB_NAME'),
        encrypt: toBoolean('DB_ENCRYPT')
    },

    jwt: {
        accessSecret: required('JWT_ACCESS_SECRET')!,
        refreshSecret: required('JWT_REFRESH_SECRET'),
        accessExpiresIn: process.env.JWT_ACCESS_EXPIRES_IN ?? '15m',
        refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN ?? '7d'
    }

};







