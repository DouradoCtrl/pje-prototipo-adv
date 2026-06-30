## 1. Backend Setup & SQLite Database

- [x] 1.1 Create backend directory, initialize npm project, and install dependencies (express, sqlite3, bcryptjs, jsonwebtoken, cors, dotenv)
- [x] 1.2 Setup SQLite database file structure and initial migration script to create `users` table with username/email and password fields
- [x] 1.3 Implement authentication REST API endpoints in Express (POST `/api/auth/register` and POST `/api/auth/login`) with bcrypt password hashing and JWT payload creation
- [x] 1.4 Write simple integration tests or verification scripts for backend login/register APIs

## 2. Frontend Setup & Tailwind CSS

- [x] 2.1 Use Angular CLI to generate a new Angular project under `frontend/` directory (version 19 or latest, routing enabled, SSR disabled)
- [x] 2.2 Configure Tailwind CSS within the newly created Angular project by installing packages and updating configuration files
- [x] 2.3 Set up basic Angular routing routes including `/login`, `/register`, `/dashboard`, and default redirects

## 3. Angular Authentication Logic & User Interface

- [x] 3.1 Create `AuthService` in Angular using HttpClient to connect to backend register and login endpoints, managing JWT tokens in `localStorage`
- [x] 3.2 Implement JWT Interceptor to automatically attach Bearer token to outgoing HTTP requests (if needed)
- [x] 3.3 Create Login component with a responsive card form, input validation, Tailwind CSS styling, error displaying, and integration with `AuthService`
- [x] 3.4 Create Register component with Tailwind CSS styling and integration with `AuthService` registration method

## 4. Route Guard & Verification

- [x] 4.1 Create `AuthGuard` using Angular Router to protect dashboard and redirect unauthorized users to login page
- [x] 4.2 Create Dashboard component displaying user information and a Logout button that invalidates the local session and redirects to login page
- [x] 4.3 Verify end-to-end integration by spinning up both applications and testing registration, login, route guard redirection, and session logout
