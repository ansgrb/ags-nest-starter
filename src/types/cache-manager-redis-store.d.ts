declare module 'cache-manager-redis-store' {
  import { RedisClientType } from 'redis';

  export interface RedisCache {
    client: RedisClientType;
    getClient(): RedisClientType;
    quit(): Promise<void>;
  }

  export interface RedisStoreConfig {
    host: string;
    port: number;
    password?: string;
    username?: string;
    ttl?: number;
    no_ready_check?: boolean;
  }

  export const redisStore: {
    create: (config: RedisStoreConfig) => Promise<RedisCache>;
  };
  export default redisStore;
}
