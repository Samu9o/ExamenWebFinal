import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePostDto } from './dto/create-post.dto';
import { CreateUserDto } from './dto/create-user.dto';
import { Post } from './entities/post.entity';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    @InjectRepository(Post)
    private readonly postsRepository: Repository<Post>,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    const user = this.usersRepository.create({
      ...createUserDto,
      followers: createUserDto.followers ?? 0,
    });

    return this.usersRepository.save(user);
  }

  findAll(): Promise<User[]> {
    return this.usersRepository.find({
      relations: {
        posts: true,
      },
    });
  }

  async createPost(userId: number, createPostDto: CreatePostDto): Promise<Post> {
    const user = await this.usersRepository.findOneBy({ id: userId });

    if (!user) {
      throw new NotFoundException('Usuario no existe');
    }

    const post = this.postsRepository.create({
      ...createPostDto,
      likes: createPostDto.likes ?? 0,
      user,
    });

    return this.postsRepository.save(post);
  }

  async findPosts(userId: number): Promise<Post[]> {
    const user = await this.usersRepository.findOneBy({ id: userId });

    if (!user) {
      throw new NotFoundException('Usuario no existe');
    }

    return this.postsRepository.find({
      where: {
        user: {
          id: userId,
        },
      },
      relations: {
        comments: true,
      },
    });
  }
}
