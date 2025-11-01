import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { CreatePostDto } from '../src/posts/dto/create-post.dto';
import { UpdatePostDto } from '../src/posts/dto/update-post.dto';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

describe('PostsController (e2e)', () => {
  let app: INestApplication;
  let token: string;
  let postId: number;

  let server: import('http').Server;

  beforeEach(async () => {
    await prisma.post.deleteMany();
    await prisma.user.deleteMany();

    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
    server = app.getHttpServer() as unknown as import('http').Server;

    // Register a user and get a token
    await request(server).post('/auth/register').send({
      email: 'test@example.com',
      name: 'Test User',
      password: 'password',
    });

    const loginResponse = await request(server)
      .post('/auth/login')
      .send({ email: 'test@example.com', password: 'password' });

    token = loginResponse.body.data.access_token;
  });

  afterAll(async () => {
    await prisma.$disconnect();
    await app.close();
  });

  it('/posts (POST)', async () => {
    const createPostDto: CreatePostDto = { title: 'Test Post' };
    const response = await request(server)
      .post('/posts')
      .set('Authorization', `Bearer ${token}`)
      .send(createPostDto)
      .expect(201);

    expect(response.body.data).toHaveProperty('id');
    postId = response.body.data.id;
    expect(response.body.data.title).toEqual(createPostDto.title);
  });

  it('/posts (GET)', async () => {
    // Create a post first
    const createPostDto: CreatePostDto = { title: 'Test Post' };
    await request(server)
      .post('/posts')
      .set('Authorization', `Bearer ${token}`)
      .send(createPostDto);

    return request(server)
      .get('/posts')
      .expect(200)
      .then((response: any) => {
        expect(Array.isArray(response.body.data)).toBe(true);
        expect(response.body.data.length).toBeGreaterThan(0);
      });
  });

  it('/posts/:id (GET)', async () => {
    // Create a post first
    const createPostDto: CreatePostDto = { title: 'Test Post' };
    const postResponse = await request(server)
      .post('/posts')
      .set('Authorization', `Bearer ${token}`)
      .send(createPostDto);
    postId = postResponse.body.data.id;

    return request(server)
      .get(`/posts/${postId}`)
      .expect(200)
      .then((response: any) => {
        expect(response.body.data).toHaveProperty('id');
        expect(response.body.data.id).toEqual(postId);
      });
  });

  it('/posts/:id (PATCH)', async () => {
    // Create a post first
    const createPostDto: CreatePostDto = { title: 'Test Post' };
    const postResponse = await request(server)
      .post('/posts')
      .set('Authorization', `Bearer ${token}`)
      .send(createPostDto);
    postId = postResponse.body.data.id;

    const updatePostDto: UpdatePostDto = { title: 'Updated Post' };
    return request(server)
      .patch(`/posts/${postId}`)
      .set('Authorization', `Bearer ${token}`)
      .send(updatePostDto)
      .expect(200)
      .then((response: any) => {
        expect(response.body.data).toHaveProperty('id');
        expect(response.body.data.title).toEqual(updatePostDto.title);
      });
  });

  it('/posts/:id (DELETE)', async () => {
    // Create a post first
    const createPostDto: CreatePostDto = { title: 'Test Post' };
    const postResponse = await request(server)
      .post('/posts')
      .set('Authorization', `Bearer ${token}`)
      .send(createPostDto);
    postId = postResponse.body.data.id;

    return request(server)
      .delete(`/posts/${postId}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
  });
});
