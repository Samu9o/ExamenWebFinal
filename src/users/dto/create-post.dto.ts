import { Type } from 'class-transformer';
import { IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';

export class CreatePostDto {
  @IsString()
  @IsNotEmpty()
  caption: string;

  @Type(() => Number)
  @IsInt()
  @Min(0)
  @IsOptional()
  likes?: number = 0;
}
