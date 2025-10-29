import { Injectable, LoggerService as NestLogger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as winston from 'winston';
import { LogContext, LoggerConfig } from './logger.types';
import { ConfigSchema } from '../../config/config.types';

@Injectable()
export class LoggerService implements NestLogger {
  private logger: winston.Logger;
  private config: LoggerConfig;

  constructor(
    private readonly configService: ConfigService<ConfigSchema, true>,
  ) {
    const appConfig = this.configService.get<ConfigSchema['app']>('app');
    this.config = {
      level:
        (appConfig?.environment || 'development') === 'development'
          ? 'debug'
          : 'warn',
      timestamp: true,
      serviceName: 'ags-nest-starter',
    };

    const { combine, timestamp, json, colorize, printf } = winston.format;

    const logFormat =
      this.config.level === 'debug'
        ? combine(
            colorize(),
            timestamp(),
            printf((info: winston.Logform.TransformableInfo) => {
              const { timestamp, level, message, context, meta } = info;
              return `${timestamp as string} ${level}: [${context as string}] ${
                message as string
              } ${meta ? JSON.stringify(meta) : ''}`;
            }),
          )
        : combine(timestamp(), json());

    this.logger = winston.createLogger({
      level: this.config.level,
      format: logFormat,
      transports: [new winston.transports.Console()],
    });
  }

  log(message: string, context?: string, data?: LogContext): void {
    this.logger.info(message, { context, meta: data });
  }

  error(
    message: string,
    trace?: string,
    context?: string,
    data?: LogContext,
  ): void {
    this.logger.error(message, { context, trace, meta: data });
  }

  warn(message: string, context?: string, data?: LogContext): void {
    this.logger.warn(message, { context, meta: data });
  }

  debug(message: string, context?: string, data?: LogContext): void {
    this.logger.debug(message, { context, meta: data });
  }

  verbose(message: string, context?: string, data?: LogContext): void {
    this.logger.verbose(message, { context, meta: data });
  }
}
