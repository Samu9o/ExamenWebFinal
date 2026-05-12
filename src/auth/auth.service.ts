import { Injectable } from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { RegisterDto } from './dto/register.dto';

type RegisteredClient = {
  apiKey: string;
  name: string;
  email: string;
};

@Injectable()
export class AuthService {
  private readonly clients = new Map<string, RegisteredClient>();

  register(registerDto: RegisterDto): RegisteredClient {
    const client = {
      apiKey: uuid(),
      name: registerDto.name,
      email: registerDto.email,
    };

    this.clients.set(client.apiKey, client);
    return client;
  }

  isValidApiKey(apiKey?: string): boolean {
    if (!apiKey) {
      return false;
    }

    return this.clients.has(apiKey);
  }
}
