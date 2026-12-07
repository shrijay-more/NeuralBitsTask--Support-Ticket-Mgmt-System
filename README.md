# Support Ticket Management System

A full-stack Support Ticket Management System that allows users to create, track, and manage support tickets while providing administrators with the ability to monitor and manage tickets submitted by all users.

The application provides separate dashboards for users and administrators, secure authentication, ticket management, search, filtering, and role-based access control.

## Tech Stack

**Frontend:**
- React
- Vite
- JavaScript (ES6+)
- React Router DOM
- Axios
- CSS3

**Backend:**
- Node.js
- Express.js
- Mongoose

**Database:**
- MongoDB Atlas

**Authentication and Security:**
- JSON Web Token (JWT)
- bcryptjs
- Role-based authorization
- Server-side validation

**Development and Testing Tools:**
- Visual Studio Code
- Postman
- Git and GitHub

## Features

### Authentication

- User registration and login.
- Secure password hashing using bcryptjs.
- JWT-based authentication.
- Protected backend routes.
- Role-based access for users and administrators.
- Server-side logout using token versioning.
- New registrations are assigned the User role by default.

### User Dashboard

- Create new support tickets.
- View all personally submitted tickets.
- View individual ticket details.
- Edit tickets while their status is Open.
- Delete tickets while their status is Open.
- View ticket priority and current status.

### Admin Dashboard

- View all tickets submitted by users.
- Search tickets by title.
- Filter tickets by status and priority.
- View ticket details and creator information.
- Update ticket status.
- Monitor and manage submitted tickets.

### Additional Features

- Responsive user and admin dashboards.
- Form validation and error handling.
- Loading and empty states.
- MongoDB Atlas integration for persistent data storage.
- Ticket ownership verification.
- Organized frontend components and stylesheets.


## Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js and npm
- Git
- MongoDB Atlas account
- Postman (optional, for API testing)

### 1. Clone the Repository

git clone https://github.com/shrijay-more/NeuralBitsTask--Support-Ticket-Mgmt-System.git

### 2. Backend Setup

Navigate to the backend directory:

cd NeuralBitsTask--Support-Ticket-Mgmt-System/backend

Install dependencies:

npm install

Create a `.env` file inside the backend directory and configure the required environment variables using `backend/.env.example` as a reference.

Configure your MongoDB Atlas connection string, JWT secret, and administrator account details.

Create the administrator account:

npm run seed:admin

Start the backend development server:

npm run dev

The backend runs at:

`http://localhost:5000`

Health check endpoint:

`http://localhost:5000/api/health`

### 3. Frontend Setup

Open a new terminal and navigate to the frontend directory:

cd NeuralBitsTask--Support-Ticket-Mgmt-System/frontend

Install dependencies:

npm install

Start the frontend development server:

npm run dev

The frontend application runs at:

`http://localhost:5173`

Make sure the backend server is running before using the frontend application.

## Application Routes

**Frontend Routes:**

- `/` : Login page
- `/register` : User registration page
- `/dashboard` : User dashboard
- `/admin` : Admin dashboard
- `/tickets/:id` : Ticket details page

**Backend API Base URL:**

`http://localhost:5000/api`

The backend provides authentication, user, ticket, and administrator API endpoints.

Refer to `backend/README.md` for the complete API documentation.

## Database

**Database:** MongoDB Atlas

**Models:**

- User : Stores user details, email, hashed password, role, and token version.
- Ticket : Stores ticket title, description, priority, status, creator reference, and timestamps.

Ticket status values:

- Open
- In Progress
- Resolved

Ticket priority values:

- Low
- Medium
- High

## Testing

Backend API testing was performed manually using Postman.

Testing covers:

- User registration and login.
- Duplicate email and invalid input validation.
- JWT authentication and logout.
- User and administrator authorization.
- Ticket creation, retrieval, updating, and deletion.
- Ticket ownership restrictions.
- Administrator search and filtering.
- Ticket status updates.

The Postman collection and testing screenshots are maintained in the `postman/` directory.

## Documentation

For more detailed information, refer to the individual documentation files:

- `backend/README.md` : Backend installation, environment configuration, API endpoints, database models, and authentication.
- `frontend/README.md` : Frontend installation, technologies, application routes, and features.

## Future Improvements

- Pagination and sorting for ticket listings.
- Automated backend API tests.
- Ticket activity history.
- Email notifications.
- Password reset functionality.
- Production deployment.

## AI Assistance Disclosure

AI tools were used during development for guidance, debugging, code suggestions, documentation, and understanding implementation concepts. The application was developed, tested, and reviewed as part of the project work.


**Project:** Support Ticket Management System

**Repository:** [GitHub – Support Ticket Management System](https://github.com/shrijay-more/NeuralBitsTask--Support-Ticket-Mgmt-System)