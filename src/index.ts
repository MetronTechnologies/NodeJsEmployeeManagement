import { createServer } from './api/server';
import { AppDataSource } from './config/database';
import logger from './core/infrastructure/logger';
import { env } from './config/env';




async function bootstrap() {
    try {
        await AppDataSource.initialize();
        logger.info('Database connected');

        const app = createServer();

        app.listen(
            env.port,
            () => {
                console.log(`🚀 Server running on port ${env.port}`);
            }
        )
    } catch (error) {
        logger.error(error, 'Failed to start application');
        process.exit(1);

    }
}


bootstrap();








