# Express.js REST API with Prisma ORM & PostgreSQL

A modern backend REST API built with **Express.js**, **Prisma ORM**, and **PostgreSQL**. This project features user management, posts, and comments with relationship structures, automatic comment count tracking, and robust JSON serialization.

## Features

- 👥 **User Management**: Complete CRUD operations for user accounts.
- 📝 **Post Management**: CRUD operations for posts associated with users. Includes comments automatically in fetch.
- 💬 **Comment System**: Add comments to posts. Automatically increments and decrements the post's `commentCount` upon creation or deletion.
- ⚙️ **Prisma ORM Integration**: Structured schema, PostgreSQL database adapter, and Prisma client.
- 🛠️ **BigInt JSON Serialization**: Includes a global patch for `BigInt.prototype.toJSON` to prevent Express from crashing when sending database schemas with `BigInt` (like `commentCount`).

---

## Tech Stack

- **Runtime**: Node.js (v22.x recommended)
- **Framework**: Express.js
- **Database ORM**: Prisma (v7.x)
- **Database**: PostgreSQL (via `pg` & `@prisma/adapter-pg`)
- **Process Manager**: Nodemon (for development)

---

## Getting Started

### 1. Prerequisites

Make sure you have the following installed on your machine:
- **Node.js** (v20+ or v22.x)
- **PostgreSQL** database running locally or hosted online.

### 2. Installation

Clone the repository and install the dependencies:

```bash
npm install
```

### 3. Environment Variables Configuration

Create a `.env` file in the root directory (or update the existing one) with your credentials:

```env
PORT=3000
DATABASE_URL="postgresql://<username>:<password>@localhost:5432/<database_name>?schema=public"
```

### 4. Database Setup & Client Generation

Synchronize the database schema with the Prisma schema and generate the client code:

```bash
# Push schema changes to your database
npx prisma db push

# Generate the Prisma client
npx prisma generate
```

### 5. Running the Server

Start the development server with hot-reloading (nodemon):

```bash
npm run server
```

The server will be running at `http://localhost:3000`.

---

## API Endpoints

### 👥 User Routes (`/api/user`)

| Method | Endpoint | Description | Payload Example |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/user` | Fetch all users (includes user posts & comment counts) | N/A |
| **GET** | `/api/user/:id` | Fetch a single user by ID | N/A |
| **POST** | `/api/user` | Create a new user | `{ "name": "John Doe", "email": "john@example.com", "password": "securepassword" }` |
| **PUT** | `/api/user/:id` | Update user details | `{ "name": "John Smith", "email": "john.smith@example.com" }` |
| **DELETE** | `/api/user/:id` | Delete user and cascade delete posts/comments | N/A |

### 📝 Post Routes (`/api/post`)

| Method | Endpoint | Description | Payload Example |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/post` | Fetch all posts (includes comments) | N/A |
| **GET** | `/api/post/:id` | Fetch a single post by ID | N/A |
| **POST** | `/api/post` | Create a post associated with a user | `{ "userId": 1, "title": "My First Post", "description": "This is the body" }` |
| **PUT** | `/api/post/:id` | Update post title/description | `{ "title": "Updated Title" }` |
| **DELETE** | `/api/post/:id` | Delete a post and its comments | N/A |

### 💬 Comment Routes (`/api/comment`)

| Method | Endpoint | Description | Payload Example |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/comment` | Fetch all comments | N/A |
| **GET** | `/api/comment/:id` | Fetch a single comment by ID | N/A |
| **POST** | `/api/comment` | Add comment & increment post's `commentCount` | `{ "user_id": 1, "post_id": 1, "comment": "Amazing post!" }` |
| **PUT** | `/api/comment/:id` | Update comment text | `{ "comment": "Actually, I changed my mind..." }` |
| **DELETE** | `/api/comment/:id` | Delete comment & decrement post's `commentCount` | N/A |

---

## Project Structure

```text
├── DB/
│   └── db.config.js          # Prisma Client setup & BigInt JSON patch
├── controllers/
│   ├── UserController.js     # User route controller logic
│   ├── PostController.js     # Post route controller logic
│   └── CommentController.js  # Comment route controller logic
├── prisma/
│   ├── schema.prisma         # Database models & configuration
│   └── migrations/           # Database migration SQL files
├── routes/
│   ├── index.js              # Root router combining all routes
│   ├── UserRoutes.js         # User API endpoints mapping
│   ├── PostRoutes.js         # Post API endpoints mapping
│   └── CommentRoutes.js      # Comment API endpoints mapping
├── .env                      # Environment configurations (ignored in git)
├── package.json              # Project dependencies and script runner
├── server.js                 # Entry point of the Express application
└── README.md                 # Project documentation
```
