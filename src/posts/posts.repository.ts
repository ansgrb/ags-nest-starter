import { Injectable } from '@nestjs/common';
import { Prisma, Post } from '@prisma/client';
import { DatabaseService } from '../database/database.service';

@Injectable()
export class PostsRepository {
  constructor(private readonly databaseService: DatabaseService) {}

  async create(data: Prisma.PostCreateInput): Promise<Post> {
    return this.databaseService.post.create({ data });
  }

  async findAll(): Promise<Post[]> {
    return this.databaseService.post.findMany();
  }

  async findOne(id: number): Promise<Post | null> {
    return this.databaseService.post.findUnique({ where: { id } });
  }

  async update(id: number, data: Prisma.PostUpdateInput): Promise<Post> {
    return this.databaseService.post.update({ where: { id }, data });
  }

  async remove(id: number): Promise<Post> {
    return this.databaseService.post.delete({ where: { id } });
  }
}
