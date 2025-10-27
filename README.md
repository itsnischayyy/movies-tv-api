# Personal Movies & TV Shows API

A production-ready RESTful API service for managing a personal collection of favorite movies and TV shows. Built with Node.js, Express, TypeScript, and MySQL.

## 🚀 Features

-   **Full CRUD Operations** for Movies and TV Shows entries.
-   **Advanced Search & Filtering**: Filter by type, year, rating, genre, and full-text search.
-   **Pagination & Sorting**: Efficient data retrieval for large collections.
-   **Statistics Endpoint**: Aggregated data insights (counts, averages, budgets).
-   **Robust Validation**: Runtime request validation using Zod.
-   **Security**: Helmet headers, CORS configuration, and Rate Limiting.
-   **Documentation**: Interactive Swagger/OpenAPI documentation.
-   **Standardized Error Handling**: Consistent JSON error responses.
-   **Docker Support**: Ready for containerization with `Dockerfile` and `docker-compose.yml`.

## 🛠️ Tech Stack

-   **Runtime**: Node.js v18+
-   **Framework**: Express.js
-   **Language**: TypeScript
-   **Database**: MySQL 8.0+
-   **ORM**: Prisma
-   **Validation**: Zod
-   **Docs**: Swagger UI / OpenAPI
-   **Containerization**: Docker

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your system:

-   **Node.js**: Version 18 or higher.
-   **NPM** or **Yarn**: Included with Node.js.
-   **MySQL Server**: Version 8.0 or higher, running and accessible.
-   **Git**: For cloning the repository.
-   **(Optional) Docker and Docker Compose**: For running the application in a container.

---

## 🚀 Getting Started: Step-by-Step Guide

Follow these instructions to get the project up and running on your local machine.

### 1. Clone the Repository

First, clone the project from GitHub to your local machine.

```bash
git clone https://github.com/itsnischayyy/movies-tv-api.git
cd movies-tv-api
```

### 2. Install Dependencies

Install all the necessary npm packages defined in `package.json`.

```bash
npm install
```

### 3. Set Up Environment Variables

The application uses a `.env` file for configuration. Copy the example file to create your own local configuration.

```bash
cp .env.example .env
```

Now, open the `.env` file and **edit the `DATABASE_URL`** to match your MySQL connection details.

**Example `.env` content:**
```
# Server Configuration
NODE_ENV=development
PORT=3000
API_VERSION=v1

# Database URL for Prisma
# Format: mysql://USER:PASSWORD@HOST:PORT/DATABASE_NAME
DATABASE_URL="mysql://root:password@localhost:3306/movies_tv_db"

# ... other variables
```

**Important**: Make sure the user and database (`movies_tv_db` in this example) exist in your MySQL server. You may need to create the database manually first:
```sql
CREATE DATABASE movies_tv_db;
```

### 4. Database Migration

Prisma uses migration files to create and manage the database schema. Run the following command to apply the initial migration, which will create the `movies_tv_shows` table.

```bash
npx prisma migrate dev --name init
```
This command will:
1.  Read your `prisma/schema.prisma` file.
2.  Create the necessary tables and columns in your database.
3.  Generate the Prisma Client, which provides type-safe database access.

### 5. Seed the Database (Optional but Recommended)

To populate your database with initial sample data, run the seed script. This is useful for testing the API endpoints immediately.

```bash
npx prisma db seed
```
This command executes the `prisma/seed.ts` file.

### 6. Run the Application

You can now start the server in development mode. This mode uses `nodemon` to automatically restart the server whenever you make changes to the code.

```bash
npm run dev
```

If everything is successful, you will see the following output in your terminal:
```
🚀 Server running on port 3000
📚 API Docs available at http://localhost:3000/api-docs
```

### 7. Verify the Setup

Your API is now running! You can verify it's working by:
1.  **Visiting the Health Check Endpoint**: Open your browser or use `curl` to access `http://localhost:3000/api/v1/health`.
2.  **Exploring the API Docs**: Navigate to **http://localhost:3000/api-docs** in your browser to see the interactive Swagger UI. From there, you can test all the available endpoints.

---

## 🐳 Running with Docker (Alternative Setup)

If you have Docker installed, you can run the entire application stack (API + Database) with a single command.

1.  **Ensure Docker is running.**
2.  **Build and start the containers:**
    ```bash
    docker-compose up --build
    ```
    This command will:
    -   Create a MySQL container.
    -   Build a Docker image for the Node.js API.
    -   Start both containers and connect them.

    The API will be available at `http://localhost:3000`.

3.  **Run Migrations inside the Docker container:**
    Open a new terminal and run:
    ```bash
    docker-compose exec api npx prisma migrate dev
    ```

4.  **Seed the Database inside the container:**
    ```bash
    docker-compose exec api npx prisma db seed
    ```

---

## 📜 Available Scripts

-   `npm run dev`: Starts the server in development mode with hot-reloading.
-   `npm start`: Starts the server in production mode (requires `npm run build` first).
-   `npm run build`: Compiles the TypeScript code to JavaScript in the `dist/` directory.
-   `npm run lint`: Lints the code for style and errors.
-   `npm run format`: Formats the code using Prettier.
-   `npm run db:migrate`: Applies database migrations.
-   `npm run db:seed`: Seeds the database with initial data.

## 📂 Project Structure

```
src/
├── config/         # Environment and 3rd party configs (Swagger, DB)
├── controllers/    # Request handlers, extracting data, sending responses
├── middlewares/    # Express middlewares (Error handling, Validation)
├── routes/         # API route definitions
├── services/       # Business logic and database interaction layer
├── validators/     # Zod schema definitions
└── app.ts          # App entry point and setup
prisma/
├── migrations/     # Database migration files
├── schema.prisma   # The single source of truth for your DB schema
└── seed.ts         # Script for seeding the database
```