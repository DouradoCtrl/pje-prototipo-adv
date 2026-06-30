## Why

There is a need to establish a secure and user-friendly authentication foundation for the prototype application. By downloading the latest version of Angular and integrating it with Tailwind CSS and an SQLite database, we provide a modern, responsive interface coupled with a lightweight, robust database for authentication.

## What Changes

- Initialize a new Angular application using the latest version.
- Configure Tailwind CSS in the Angular application for styling.
- Create a responsive and modern login/registration screen in Angular.
- Implement an Angular authentication service, auth guards, and JWT token management.
- Create a lightweight backend API (using Node.js and Express) to handle user authentication (signup, login, token verification).
- Configure an SQLite database in the backend to store user credentials securely (with hashed passwords).

## Capabilities

### New Capabilities
- `user-auth`: Covers user registration, secure login, password hashing, JWT session token generation/validation, authentication route guards, and UI screens for login and register.

### Modified Capabilities
<!-- No modified capabilities since this is a clean workspace -->

## Impact

- **Frontend**: A new Angular application under `frontend/` directory.
- **Backend**: A new Node.js Express server under `backend/` directory.
- **Dependencies**: Tailwind CSS, SQLite3/Better-SQLite3, Express, JWT, bcryptjs, Angular routing.
