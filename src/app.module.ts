import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { MetricsModule } from './metrics/metrics.module';
import { PostsModule } from './posts/posts.module';
import { Comment } from './posts/entities/comment.entity';
import { Post } from './users/entities/post.entity';
import { User } from './users/entities/user.entity';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: 'instagram.db',
      entities: [User, Post, Comment],
      synchronize: true,
      autoLoadEntities: true,
    }),
    AuthModule,
    MetricsModule,
    UsersModule,
    PostsModule,
  ],
})
export class AppModule {}
