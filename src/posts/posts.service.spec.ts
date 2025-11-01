import { Test, TestingModule } from '@nestjs/testing';
import { PostsService } from './posts.service';
import { PostsRepository } from './posts.repository';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

const mockPostsRepository = {
  create: jest.fn(),
  findAll: jest.fn(),
  findOne: jest.fn(),
  update: jest.fn(),
  remove: jest.fn(),
};

describe('PostsService', () => {
  let service: PostsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PostsService,
        {
          provide: PostsRepository,
          useValue: mockPostsRepository,
        },
      ],
    }).compile();

    service = module.get<PostsService>(PostsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a post', async () => {
    const createPostDto: CreatePostDto = { title: 'Test Post' };
    const userId = 1;
    const expectedResult = { id: 1, ...createPostDto, authorId: userId };
    mockPostsRepository.create.mockResolvedValue(expectedResult);

    const result = await service.create(createPostDto, userId);
    expect(result).toEqual(expectedResult);
    expect(mockPostsRepository.create).toHaveBeenCalledWith({
      ...createPostDto,
      author: {
        connect: {
          id: userId,
        },
      },
    });
  });

  it('should find all posts', async () => {
    const expectedResult = [{ id: 1, title: 'Test Post' }];
    mockPostsRepository.findAll.mockResolvedValue(expectedResult);

    const result = await service.findAll();
    expect(result).toEqual(expectedResult);
    expect(mockPostsRepository.findAll).toHaveBeenCalled();
  });

  it('should find one post', async () => {
    const id = 1;
    const expectedResult = { id: 1, title: 'Test Post' };
    mockPostsRepository.findOne.mockResolvedValue(expectedResult);

    const result = await service.findOne(id);
    expect(result).toEqual(expectedResult);
    expect(mockPostsRepository.findOne).toHaveBeenCalledWith(id);
  });

  it('should update a post', async () => {
    const id = 1;
    const updatePostDto: UpdatePostDto = { title: 'Updated Post' };
    const expectedResult = { id: 1, ...updatePostDto };
    mockPostsRepository.update.mockResolvedValue(expectedResult);

    const result = await service.update(id, updatePostDto);
    expect(result).toEqual(expectedResult);
    expect(mockPostsRepository.update).toHaveBeenCalledWith(id, updatePostDto);
  });

  it('should remove a post', async () => {
    const id = 1;
    const expectedResult = { id: 1, title: 'Test Post' };
    mockPostsRepository.remove.mockResolvedValue(expectedResult);

    const result = await service.remove(id);
    expect(result).toEqual(expectedResult);
    expect(mockPostsRepository.remove).toHaveBeenCalledWith(id);
  });
});
