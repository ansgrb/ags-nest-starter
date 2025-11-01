import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from 'nestjs-pino';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useLogger(app.get(Logger));
  await app.listen(3000);
}

// call bootstrap and explicitly ignore the returned promise here
bootstrap().catch((e) => {
  console.error(e);
  process.exit(1);
});
