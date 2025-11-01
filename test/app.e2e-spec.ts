import * as request from 'supertest';
import { server } from './setup';

describe('AppController (e2e)', () => {
  it('/ (GET)', () => {
    return request(server as unknown as import('http').Server)
      .get('/')
      .expect(200)
      .expect({ data: 'Hello World!' });
  });
});
