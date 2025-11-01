import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppService {
  constructor(private readonly configService: ConfigService) {}

  getHello() {
    const env = this.configService.get<string>('app.environment');
    console.log('Environment Variable TEST:', env);
    return {
      data: `Hello World`,
      meta: {
        pages: 10,
      },
    };
  }
}
