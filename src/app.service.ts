import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { LoggerService } from './core/logger/logger.service';
import { DatabaseService } from './database/database.service';

@Injectable()
export class AppService {
  private context = `AppService`;
  constructor(
    private readonly configService: ConfigService,
    private readonly logger: LoggerService,
    private readonly databaseService: DatabaseService,
  ) {}

  getHello() {
    this.logger.log(`Calling log from inside getHello method`, this.context, {
      userId: 123,
      superAdmin: true,
    });
    const env = this.configService.get<string>('environment');
    console.log('Environment Variable TEST:', env);
    return {
      data: `Hello World`,
      meta: {
        pages: 10,
      },
    };
  }

  async createUser(email: string) {
    this.logger.log(`Creating new user with email: ${email}`, this.context);
    return this.databaseService.user.create({
      data: { email },
    });
  }

  async getAllUsers() {
    this.logger.log('Fetching all users', this.context);
    return this.databaseService.user.findMany();
  }

  async getUserById(id: number) {
    this.logger.log(`Fetching user with id: ${id}`, this.context);
    return this.databaseService.user.findUnique({
      where: { id },
    });
  }
}
