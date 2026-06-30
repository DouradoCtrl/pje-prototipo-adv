## ADDED Requirements

### Requirement: User Registration
The backend system SHALL allow a new user to register by providing an email and a password. The password MUST be encrypted before storing it in the SQLite database. The system SHALL return a success message or an appropriate error (e.g., email already exists).

#### Scenario: Successful Registration
- **WHEN** a user submits a valid email and password that does not exist in the database
- **THEN** the backend hashes the password, stores the credentials in the SQLite database, and returns a 201 Created status code

#### Scenario: Failed Registration due to Existing Email
- **WHEN** a user submits an email that is already registered in the SQLite database
- **THEN** the backend does not store the credentials and returns a 400 Bad Request status code indicating the email is taken

### Requirement: User Login Authentication
The backend system SHALL authenticate users by verifying their email and password against the SQLite database. Upon successful verification, the system SHALL generate and return a JSON Web Token (JWT).

#### Scenario: Successful Login
- **WHEN** a user submits valid email and password credentials
- **THEN** the backend verifies the hashed password, generates a JWT session token, and returns it with a 200 OK status code

#### Scenario: Failed Login with Invalid Credentials
- **WHEN** a user submits an invalid email or an incorrect password
- **THEN** the backend returns a 401 Unauthorized status code

### Requirement: Login Interface Layout and Tailwind Styling
The Angular frontend application SHALL display a responsive and visually appealing login and registration page styled using Tailwind CSS, featuring modern aesthetics like cards, clean typography, hover states, and clear validation feedback.

#### Scenario: Display Login Form
- **WHEN** a user visits the login route `/login`
- **THEN** the page displays input fields for email and password, a submit button, and a link to switch to the registration form

### Requirement: Client Route Guard and Protection
The Angular frontend application SHALL protect internal routes (e.g., `/dashboard`) using a route guard that checks for the presence and validity of the stored JWT token. Unauthenticated users trying to access protected routes SHALL be redirected to `/login`.

#### Scenario: Authorized Access to Protected Route
- **WHEN** an authenticated user with a valid JWT token navigates to `/dashboard`
- **THEN** the Angular route guard allows access to the dashboard page

#### Scenario: Unauthorized Access Redirect
- **WHEN** an unauthenticated user attempts to navigate to `/dashboard`
- **THEN** the Angular route guard intercepts the navigation and redirects the user to `/login`
