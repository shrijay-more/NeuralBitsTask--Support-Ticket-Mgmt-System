# Support Ticket Management System – Backend

A RESTful backend for a Support Ticket Management System built using **Node.js, Express.js, MongoDB and Mongoose**.

The backend provides authentication, role-based authorization, ticket management, and administrative operations.

## 1. Tech Stack

Technology : Purpose 

| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modeling |
| bcryptjs | Password hashing |
| JSON Web Token (JWT) | Authentication |
| dotenv | Environment variable management |
| CORS | Frontend-backend communication |

## 2. Features

### Authentication
- User registration and login.
- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected API routes.
- Server-side logout using token versioning.
- New registrations are assigned the User role by default.

### User Features
- View personal profile.
- Create support tickets.
- View all tickets created by the logged-in user.
- View individual ticket details.
- Update own tickets while their status is Open.
- Delete own tickets while their status is Open.

### Admin Features
- Secure admin account creation through a seed script.
- Admin-only authorization.
- View all tickets submitted by users.
- Filter tickets by status and priority.
- Search tickets by title.
- Update ticket status.

### Security and Validation
- Passwords are hashed before storage.
- JWT verification on protected routes.
- Role-based access control.
- Ticket ownership verification.
- Server-side input validation.
- Users cannot access or modify other users' tickets.

## 3. Project Structure

```text
backend/
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   └── ticketController.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── adminMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   └── Ticket.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── ticketRoutes.js
│   │   └── adminRoutes.js
│   │
│   ├── scripts/
│   │   └── seedAdmin.js
│   │
│   ├── app.js
│   └── server.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md

## 4. Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Postman (for API testing)

### Step 1: Clone the repository

git clone https://github.com/shrijay-more/NeuralBitsTask--Support-Ticket-Mgmt-System.git

### Step 2: Navigate to the backend
cd NeuralBitsTask--Support-Ticket-Mgmt-System/backend

### Step 3: Install dependencies

npm install

### Step 4: Configure environment variables

Create a `.env` file inside the backend directory.

PORT=5000
NODE_ENV=development

MONGODB_URI=your_mongodb_atlas_connection_string

JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=1d

CLIENT_ORIGIN=http://localhost:5173

ADMIN_NAME=System Administrator
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_admin_password

Replace the placeholder values with your own configuration.

**Important:** Never commit your actual `.env` file or expose database credentials and JWT secrets.

### Step 5: Create the Admin account

Run the following command:

npm run seed:admin

This creates the administrator account in MongoDB using the environment variables.

The script checks whether the account already exists before creating it.

### Step 6: Start the backend server

For development:

npm run dev


The backend runs at:

`http://localhost:5000`

Health check:

`GET http://localhost:5000/api/health`

## 5. API Endpoints

Base URL: `http://localhost:5000`

### Authentication APIs

| Method | Endpoint | Description | Access |
| POST | `/api/auth/register` | Register a new user | Public |
| POST | `/api/auth/login` | Login user | Public |
| POST | `/api/auth/logout` | Logout user | Authenticated |

### User APIs

| Method | Endpoint | Description | Access |

| GET | `/api/users/profile` | Get logged-in user's profile | User/Admin |

### Ticket APIs

| Method | Endpoint | Description | Access |

| POST | `/api/tickets` | Create a ticket | Authenticated |
| GET | `/api/tickets` | Get own tickets | Authenticated |
| GET | `/api/tickets/:id` | Get ticket by ID | Owner |
| PUT | `/api/tickets/:id` | Update own open ticket | Owner |
| DELETE | `/api/tickets/:id` | Delete own open ticket | Owner |

### Admin APIs

| Method | Endpoint | Description | Access |

| GET | `/api/admin/tickets` | View all tickets | Admin |
| GET | `/api/admin/tickets?status=Open` | Filter by status | Admin |
| GET | `/api/admin/tickets?priority=High` | Filter by priority | Admin |
| GET | `/api/admin/tickets?search=login` | Search by title | Admin |
| PATCH | `/api/admin/tickets/:id/status` | Update ticket status | Admin |

Multiple filters can be combined:

GET /api/admin/tickets?status=Open&priority=High&search=login

## 6. Database Models

### User Model

| Field | Type | Description |

| fullName | String | User's full name |
| email | String | Unique email address |
| password | String | Hashed password |
| role | String | User or Admin |
| tokenVersion | Number | Used for JWT invalidation |
| createdAt | Date | Account creation timestamp |
| updatedAt | Date | Last update timestamp |

### Ticket Model

| Field | Type | Description |

| title | String | Ticket title |
| description | String | Ticket description |
| priority | String | Low, Medium or High |
| status | String | Open, In Progress or Resolved |
| userId | ObjectId | Reference to ticket creator |
| createdAt | Date | Ticket creation timestamp |
| updatedAt | Date | Last update timestamp |

Default ticket status: `Open`

Default ticket priority: `Medium`

## 7. Authentication and Authorization

The application uses JWT-based authentication.

After successful login, the server generates a JWT containing the user's ID, role and token version.

Protected routes verify the JWT before allowing access.

Admin routes additionally check whether the authenticated user's role is `Admin`.

Ticket ownership is verified on the server to prevent users from accessing or modifying tickets belonging to other users.

Logout increments the user's token version, invalidating previously issued tokens.

## 8. Ticket Status and Priority

### Status

- Open
- In Progress
- Resolved

### Priority

- Low
- Medium
- High

Only administrators can update ticket status.

Users can edit or delete their own tickets only while the ticket status is Open.

## 9. API Testing

The backend APIs are tested manually using Postman.

The Postman collection and testing screenshots are maintained in the project's `postman/` directory.

Testing covers:

- User registration and login.
- Duplicate email and invalid input validation.
- JWT authentication.
- User and Admin authorization.
- Ticket creation and CRUD operations.
- Ticket ownership restrictions.
- Admin filtering and title search.
- Admin ticket status updates.
- Logout and token invalidation.

## 10. NPM Scripts

| Command | Description |

| `npm run dev` | Start development server with Nodemon |
| `npm start` | Start production server |
| `npm run seed:admin` | Create the administrator account |

## 11. Future Improvements

Potential enhancements include:

- Pagination and sorting for ticket listings.
- Automated API tests.
- Ticket activity history.
- Email notifications.
- Password reset functionality.


**Project:** Support Ticket Management System  
**Backend:** Node.js, Express.js and MongoDB  
**Repository:** https://github.com/shrijay-more/NeuralBitsTask--Support-Ticket-Mgmt-System