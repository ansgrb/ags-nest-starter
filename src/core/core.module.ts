import { Global, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TransformResponseInterceptor } from './interceptors/transform-response/transform-response.interceptor';
import { APP_INTERCEPTOR } from '@nestjs/core';
import config from '../config';
import { DatabaseModule } from '../database/database.module';
import { CacheModule } from '@nestjs/cache-manager';
import { CacheService } from './cache/cache.service';
import { redisStore } from 'cache-manager-redis-store';
import { validate } from '../config/validation';
import { LoggerModule } from 'nestjs-pino';

@Global()
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [config],
      validate,
      envFilePath: ['.env'],
    }),
    LoggerModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        pinoHttp: {
          level:
            configService.get('app.environment') === 'development'
              ? 'debug'
              : 'info',
          transport:
            configService.get('app.environment') === 'development'
              ? { target: 'pino-pretty' }
              : undefined,
        },
      }),
      inject: [ConfigService],
    }),
    CacheModule.registerAsync({
      isGlobal: true,
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        store: redisStore,
        host: configService.get<string>('redis.host'),
        port: configService.get<number>('redis.port'),
        username: configService.get<string>('redis.username'),
        password: configService.get<string>('redis.password'),
        no_ready_check: true,
        ttl: 10,
        max: 1000,
      }),
      inject: [ConfigService],
    }),
    DatabaseModule,
  ],
  controllers: [],
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: TransformResponseInterceptor,
    },
    CacheService,
  ],
  exports: [CacheService],
})
export class CoreModule {}
