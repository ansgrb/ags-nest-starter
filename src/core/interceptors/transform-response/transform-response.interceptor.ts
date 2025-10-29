import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';

interface ResponseWithMeta<T = unknown> {
  data: T;
  meta: Record<string, unknown>;
}

function isResponseWithMeta(value: unknown): value is ResponseWithMeta {
  return (
    typeof value === 'object' &&
    value !== null &&
    'data' in value &&
    'meta' in value &&
    typeof (value as ResponseWithMeta).meta === 'object'
  );
}

@Injectable()
export class TransformResponseInterceptor implements NestInterceptor {
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<ResponseWithMeta> {
    return next.handle().pipe(
      map((response: unknown) => {
        if (!response) {
          return { data: [], meta: {} };
        }

        if (isResponseWithMeta(response)) {
          return {
            data: response.data,
            meta: response.meta,
          };
        }

        return {
          data: response,
          meta: {},
        };
      }),
    );
  }
}
