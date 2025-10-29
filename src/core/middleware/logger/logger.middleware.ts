import { Injectable, NestMiddleware } from '@nestjs/common';
import { LoggerService } from '../../logger/logger.service';
import { NextFunction, Request, Response } from 'express';
import { ConfigService } from '@nestjs/config';
import { ConfigSchema } from '../../../config/config.types';

interface RequestLogData extends Record<string, unknown> {
  responseTime: number;
  method: string;
  url: string;
  headers: Request['headers'];
  query: Request['query'];
  body: unknown;
}

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  constructor(
    private readonly logger: LoggerService,
    private readonly configService: ConfigService<ConfigSchema, true>,
  ) {}

  use(req: Request, res: Response, next: NextFunction) {
    const appConfig = this.configService.get<ConfigSchema['app']>('app');
    if (appConfig?.environment === 'test') {
      return next();
    }

    const start = Date.now();
    // Extract typed values from request
    const { method, url, headers, query } = req;
    const body = req.body as unknown;

    res.on('finish', () => {
      const responseTime = Date.now() - start;
      const message = `${method} ${url} ${res.statusCode} ${responseTime}ms`;
      const statusCode = res.statusCode;
      const logData: RequestLogData = {
        responseTime,
        method,
        url,
        headers,
        query,
        body,
      };

      if (statusCode >= 500) {
        this.logger.error(message, undefined, 'HTTP', logData);
      } else if (statusCode >= 400) {
        this.logger.warn(message, 'HTTP', logData);
      } else {
        this.logger.log(message, 'HTTP', logData);
      }
    });

    next();
  }
}
