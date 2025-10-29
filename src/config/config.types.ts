export interface DatabaseConfig {
  host: string;
  port: number;
  username: string;
  password: string;
  name: string;
  provider: string;
}

export interface RedisConfig {
  host: string;
  port: number;
  username?: string;
  password?: string;
}

export interface AppConfig {
  environment: string;
  port: number;
  database: DatabaseConfig;
  redis: RedisConfig;
}

export interface ConfigSchema {
  app: AppConfig;
}
