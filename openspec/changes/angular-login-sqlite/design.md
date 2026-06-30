## Context

The workspace is currently clean, with only configuration files and OpenSpec definitions. We are building a login prototype application. To make this fully functional, we require a frontend interface (built in Angular with Tailwind CSS) and a backend server to handle database CRUD operations for authentication with SQLite.

## Goals / Non-Goals

**Goals:**
- Bootstrapping the latest version of Angular and integrating it with Tailwind CSS.
- Creating a modern, responsive login and registration interface.
- Creating an Express-based Node.js backend using SQLite as the database engine.
- Securing the user registry with bcrypt password hashing and JWT token authentication.
- Implementing an Angular Router Guard to restrict access to internal pages (e.g. `/dashboard`).

**Non-Goals:**
- Complex multi-role authorization (e.g., RBAC), only simple authentication is required.
- Integration with external OAuth providers (Google, GitHub).
- High availability database cluster (SQLite is sufficient).

## Decisions

### 1. Monorepo Project Structure
We will organize the project into two distinct subdirectories within the root workspace directory:
- `backend/`: Standard Express Node.js application.
- `frontend/`: Angular application generated via Angular CLI.

### 2. Angular Version and Configuration
- **Decision**: Initialize the latest Angular version (using `npx -y @angular/cli new frontend --routing --style css --ssr false`).
- **Rationale**: We want the latest stable Angular release. Standard CSS with Tailwind integrated is clean and easy to configure. Disabling Server-Side Rendering (SSR) keeps the client prototype simple.

### 3. Styling with Tailwind CSS
- **Decision**: Install and configure Tailwind CSS v3 or v4 (using the latest instructions) inside the Angular project.
- **Rationale**: Tailwind CSS enables rapid design iterations with a clean utility-first approach.

### 4. Backend Database: SQLite with better-sqlite3 or sqlite3
- **Decision**: Use Node `sqlite3` or `better-sqlite3` driver with a file-based database (`database.sqlite`).
- **Rationale**: SQLite requires zero setup and stores data in a local file, making it perfect for rapid prototyping and local execution.

### 5. Session Management: JWT (JSON Web Tokens) and bcryptjs
- **Decision**: Authenticate requests using stateless JWT tokens, with user passwords hashed using bcryptjs.
- **Rationale**: JWT allows stateless authorization. The token will be stored in `localStorage` on the frontend and sent via an `Authorization: Bearer <token>` header for protected endpoints.

## Risks / Trade-offs

- **Risk**: Port conflicts when running both frontend (typically 4200) and backend (typically 3000) locally.
  - **Mitigation**: Standardize on port 4200 for frontend and port 3000 for backend. Configure Angular proxying if necessary, or enable CORS on the Express server.
- **Risk**: SQLite concurrent write limitations.
  - **Mitigation**: Not an issue for a prototype with low concurrency.
- **Risk**: Secret token leakage.
  - **Mitigation**: Use a simple hardcoded fallback secret key for development, but support reading from environment variables (`JWT_SECRET`).
