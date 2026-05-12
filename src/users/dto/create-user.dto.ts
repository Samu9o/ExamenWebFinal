import { Type } from 'class-transformer';
import { IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  username: string;

  @IsString()
  @IsOptional()
  bio?: string;

  @Type(() => Number)
  @IsInt()
  @Min(0)
  @IsOptional()
  followers?: number = 0;
}
