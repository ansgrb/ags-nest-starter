import { Injectable } from '@nestjs/common';
import { Prisma, User } from '@prisma/client';
import { DatabaseService } from '../database/database.service';

@Injectable()
export class AuthRepository {
  constructor(private readonly databaseService: DatabaseService) {}

  async create(data: Prisma.UserCreateInput): Promise<User> {
    return this.databaseService.user.create({ data });
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.databaseService.user.findUnique({ where: { email } });
  }
}
