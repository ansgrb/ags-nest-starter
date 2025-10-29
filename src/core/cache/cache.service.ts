import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Injectable, Inject, OnModuleDestroy } from '@nestjs/common';
import { Cache } from 'cache-manager';

type RedisClient = {
  quit: () => Promise<void>;
};

type CacheStore = Cache & {
  store: {
    getClient: () => RedisClient;
    client: RedisClient;
  };
};

@Injectable()
export class CacheService implements OnModuleDestroy {
  constructor(@Inject(CACHE_MANAGER) private readonly cache: CacheStore) {}

  async get<T>(key: string): Promise<T | undefined> {
    return await this.cache.get<T>(key);
  }

  async set(key: string, value: any, ttl?: number): Promise<void> {
    await this.cache.set(key, value, ttl);
  }

  async del(key: string): Promise<void> {
    await this.cache.del(key);
  }

  async reset(): Promise<void> {
    await this.cache.clear();
  }

  async onModuleDestroy() {
    const client = this.cache.store?.getClient();
    if (client) {
      await client.quit();
    }
  }
}
