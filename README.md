<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

<p align="center">
  A production-ready starter for NestJS applications.
</p>

## Features

- **NestJS v11**: A progressive Node.js framework for building efficient and scalable server-side applications.
- **Prisma**: Next-generation ORM for Node.js and TypeScript.
- **PostgreSQL**: A powerful, open source object-relational database system.
- **Redis**: In-memory data structure store, used as a database, cache and message broker.
- **JWT Authentication**: Secure your application with JSON Web Tokens.
- **Pino Logger**: High-performance, structured logging.
- **Configuration**: Environment-based configuration using `@nestjs/config`.
- **Validation**: Request validation with `class-validator` and `class-transformer`.
- **Linting and Formatting**: Enforce code quality with ESLint and Prettier.
- **Git Hooks**: Pre-commit hooks with Husky and lint-staged.
- **Conventional Commits**: Enforce conventional commit messages with commitlint.
- **Testing**: Unit and end-to-end tests with Jest and Supertest.

## Project setup

1.  Clone the repository:

    ```bash
    git clone https://github.com/your-username/ags-nest-starter.git
    ```

2.  Install dependencies:

    ```bash
    pnpm install
    ```

3.  Set up your environment variables by creating a `.env` file. You can use the `.env.example` file as a template:

    ```bash
    cp .env.example .env
    ```

4.  Run the database migrations:

    ```bash
    pnpm db:migrate:dev
    ```

## Running the application

```bash
# development
$ pnpm run start

# watch mode
$ pnpm run start:dev

# production mode
$ pnpm run start:prod
```

## Running tests

```bash
# unit tests
$ pnpm run test

# e2e tests
$ pnpm run test:e2e

# test coverage
$ pnpm run test:cov
```

## Example API

This starter template includes a "Posts" module with the following endpoints:

- `POST /auth/register`: Register a new user.
- `POST /auth/login`: Log in and receive a JWT.
- `GET /posts`: Get all posts.
- `GET /posts/:id`: Get a post by ID.
- `POST /posts`: Create a new post (requires authentication).
- `PATCH /posts/:id`: Update a post (requires authentication).
- `DELETE /posts/:id`: Delete a post (requires authentication).

## License

This project is [MIT licensed](LICENSE).
