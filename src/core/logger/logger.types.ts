export type WinstonLogLevel =
  | 'error'
  | 'warn'
  | 'info'
  | 'http'
  | 'verbose'
  | 'debug'
  | 'silly';

export interface LoggerConfig {
  level: WinstonLogLevel;
  timestamp: boolean;
  serviceName: string;
}

export interface LogContext {
  [key: string]: unknown;
}

export interface LogEntry {
  message: string;
  context?: string;
  data?: LogContext;
  timestamp?: string;
  level: WinstonLogLevel;
}

export interface LogFormat {
  level: string;
  message: string;
  timestamp?: string;
  context?: string;
  meta?: Record<string, unknown>;
}

export interface CustomLogger {
  log(message: string, context?: string, data?: LogContext): void;
  error(message: string, context?: string, data?: LogContext): void;
  warn(message: string, context?: string, data?: LogContext): void;
  debug(message: string, context?: string, data?: LogContext): void;
  verbose(message: string, context?: string, data?: LogContext): void;
}
