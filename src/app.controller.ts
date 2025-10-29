import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { AppService } from './app.service';
import { CreateUserDto } from './create-user.dto';
import { CacheService } from './core/cache/cache.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly cacheService: CacheService,
  ) {}

  @Get('cache-test')
  async testCache() {
    // Set a value
    await this.cacheService.set(
      'test-key',
      { message: 'Hello from Redis!' },
      60,
    );

    // Get the value back
    const cached = await this.cacheService.get('test-key');

    return {
      cached,
      timestamp: new Date(),
    };
  }

  @Get()
  getHello() {
    return this.appService.getHello();
  }

  @Post('users')
  createUser(@Body() payload: CreateUserDto) {
    return this.appService.createUser(payload.email);
  }

  @Get('users')
  getAllUsers() {
    return this.appService.getAllUsers();
  }

  @Get('users/:id')
  getUserById(@Param('id', ParseIntPipe) id: number) {
    return this.appService.getUserById(id);
  }
}
