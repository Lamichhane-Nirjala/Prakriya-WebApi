import { INestApplication, ValidationPipe } from '@nestjs/common';
import { requestLogger } from './common/middleware/request-logger.middleware.js';

// Shared by main.ts and the e2e tests, so tests run the same app as production.
export function configureApp(app: INestApplication) {
  app.enableCors({
    origin: process.env.FRONTEND_URL ?? 'http://localhost:3000',
  });

  // Before the other middleware, so it also sees requests that fail later (bad JSON, 404, ...).
  app.use(requestLogger);

  app.setGlobalPrefix('api/v1');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );
}