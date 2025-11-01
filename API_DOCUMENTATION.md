# API Documentation

This document provides documentation for the available API endpoints.

## Authentication

### Register a new user

*   **Method:** `POST`
*   **Path:** `/auth/register`
*   **Description:** Registers a new user.
*   **Body:**

    ```json
    {
      "email": "test@example.com",
      "name": "Test User",
      "password": "password123"
    }
    ```

*   **Success Response:**

    ```json
    {
      "id": 1,
      "email": "test@example.com",
      "name": "Test User"
    }
    ```

### Login

*   **Method:** `POST`
*   **Path:** `/auth/login`
*   **Description:** Authenticates a user and returns a JWT token.
*   **Body:**

    ```json
    {
      "email": "test@example.com",
      "password": "password123"
    }
    ```

*   **Success Response:**

    ```json
    {
      "access_token": "your_jwt_token"
    }
    ```

## Posts

### Create a new post

*   **Method:** `POST`
*   **Path:** `/posts`
*   **Description:** Creates a new post.
*   **Headers:**
    *   `Authorization`: `Bearer your_jwt_token`
*   **Body:**

    ```json
    {
      "title": "My First Post",
      "content": "This is the content of my first post.",
      "published": true
    }
    ```

*   **Success Response:**

    ```json
    {
      "id": 1,
      "title": "My First Post",
      "content": "This is the content of my first post.",
      "published": true,
      "authorId": 1
    }
    ```

### Get all posts

*   **Method:** `GET`
*   **Path:** `/posts`
*   **Description:** Returns all posts.
*   **Success Response:**

    ```json
    [
      {
        "id": 1,
        "title": "My First Post",
        "content": "This is the content of my first post.",
        "published": true,
        "authorId": 1
      }
    ]
    ```

### Get a single post

*   **Method:** `GET`
*   **Path:** `/posts/:id`
*   **Description:** Returns a single post by its ID.
*   **Success Response:**

    ```json
    {
      "id": 1,
      "title": "My First Post",
      "content": "This is the content of my first post.",
      "published": true,
      "authorId": 1
    }
    ```

### Update a post

*   **Method:** `PATCH`
*   **Path:** `/posts/:id`
*   **Description:** Updates a post by its ID.
*   **Headers:**
    *   `Authorization`: `Bearer your_jwt_token`
*   **Body:**

    ```json
    {
      "title": "My Updated Post Title"
    }
    ```

*   **Success Response:**

    ```json
    {
      "id": 1,
      "title": "My Updated Post Title",
      "content": "This is the content of my first post.",
      "published": true,
      "authorId": 1
    }
    ```

### Delete a post

*   **Method:** `DELETE`
*   **Path:** `/posts/:id`
*   **Description:** Deletes a post by its ID.
*   **Headers:**
    *   `Authorization`: `Bearer your_jwt_token`
*   **Success Response:**

    ```json
    {
      "id": 1,
      "title": "My Updated Post Title",
      "content": "This is the content of my first post.",
      "published": true,
      "authorId": 1
    }
    ```

## Application

### Health Check

*   **Method:** `GET`
*   **Path:** `/`
*   **Description:** Returns a welcome message from the application.
*   **Success Response:**

    ```json
    "Hello World!"
    ```
