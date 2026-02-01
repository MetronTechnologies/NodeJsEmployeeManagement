import { DataSource } from "typeorm";
import { env } from "./env";
import path from "path";



export const AppDataSource = new DataSource({
    type: 'mssql',
    host: env.db.host,
    port: env.db.port,
    username: env.db.username,
    password: env.db.password,
    database: env.db.name,
    synchronize: true,
    logging: true,
    options: {
        encrypt: process.env.DB_ENCRYPT === 'true',
        trustServerCertificate: true
    },
    entities: [
        path.join(__dirname, '..', '**', '*.entity.{ts,js}')
    ],

    migrations: [
        path.join(__dirname, '..', 'migrations', '*.{ts,js}')
    ]
});





