# Project Architecture

## 1. Project overview

**Project:** Support Ticket Management System

The application allows registered users to create and manage their own support tickets. An administrator can view all tickets, filter and search them, and update ticket statuses.

This architecture is based on the supplied *Full Stack Developer Practical Assignment*. The assignment requires authentication, separate user and admin workflows, persistent database operations, server-side validation, password hashing, backend permission enforcement, a responsive interface, a Git repository, setup documentation, database setup scripts, and sample data.

## 2. Technology stack

| Layer | Technology | Responsibility |
|---|---|---|
| Frontend | React.js | User interface and dashboards |
| Backend runtime | Node.js | Runs server-side JavaScript |
| Backend framework | Express.js | REST API routes and middleware |
| Database | MongoDB Atlas | Persistent cloud database |
| ODM | Mongoose | MongoDB schemas, validation, and queries |
| API testing | Postman | Manual endpoint and authorization testing |
| Version control | Git | Source history and meaningful commits |
| Repository hosting | GitHub | Remote source-code repository |

## 3. High-level architecture

Browser
  |
  | HTTPS requests
  v
React.js frontend
  |
  | REST API requests (JSON)
  v
Node.js + Express.js backend
  |
  +-- Authentication middleware
  +-- Role authorization middleware
  +-- Request validation
  +-- User routes/controllers/services
  +-- Ticket routes/controllers/services
  |
  | Mongoose
  v
MongoDB Atlas
  |
  +-- users collection
  +-- tickets collection
```

The React application must not connect directly to MongoDB. All database access takes place in the Express backend.

## 4. Roles and authorization

### User

- Register and log in.
- Create a ticket.
- View only tickets created by their own account.
- View the details of their own tickets.
- Edit their own tickets only while the ticket status is `Open`.
- Delete their own tickets only while the ticket status is `Open`.

### Admin

- Log in using a seeded administrator account.
- View tickets across all users.
- Filter tickets by status and priority.
- Search tickets by title.
- Update ticket status to `Open`, `In Progress`, or `Resolved`.

### Security rules

- New registrations must always be assigned the `User` role by the backend. The client must not be allowed to register as an administrator by submitting a role value.
- Passwords must be hashed before storage. Plain-text passwords must never be stored.
- Protected API routes must authenticate the request.
- Admin-only operations must enforce the `Admin` role on the backend.
- Ticket ownership must be checked on the backend for every user ticket read, update, and delete operation.
- A user must not be able to access another user's ticket by changing a ticket ID.
- Validate request data on the server; frontend validation is not a security boundary.
- Keep secrets and connection strings in environment variables. Commit only a safe `.env.example`.

## 5. Ticket rules

### Status values

- `Open` (default)
- `In Progress`
- `Resolved`

### Priority values

- `Low`
- `Medium`
- `High`

A newly created ticket receives the `Open` status. The backend records the creator and timestamps automatically. Users can edit or delete only their own tickets while their status is `Open`. The admin can update ticket status.

## 6. Proposed backend organization

```text
backend/
src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   └── ticket.controller.js
│   ├── middleware/
│   │   ├── authenticate.js
│   │   ├── authorize.js
│   │   └── error-handler.js
│   ├── models/
│   │   ├── User.js
│   │   └── Ticket.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   └── ticket.routes.js
│   ├── services/
│   │   ├── auth.service.js
│   │   └── ticket.service.js
│   ├── validators/
│   │   ├── auth.validator.js
│   │   └── ticket.validator.js
│   ├── app.js
│   └── server.js
├── scripts/
│   └── seed-admin.js
├── tests/
├── .env.example
└── package.json
```

This is the proposed structure; files will be created incrementally as we implement and test each part.

## 7. Proposed API surface

The exact request and response contracts will be recorded in `API_DOCUMENTATION.md` before implementation.

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register a regular user |
| POST | `/api/auth/login` | Public | Log in |
| POST | `/api/auth/logout` | Authenticated | Log out / invalidate client session according to the chosen token strategy |
| GET | `/api/auth/me` | Authenticated | Get current account details |
| POST | `/api/tickets` | User | Create a ticket |
| GET | `/api/tickets/my` | User | List own tickets |
| GET | `/api/tickets/:id` | Owner or Admin | Get a ticket's details |
| PATCH | `/api/tickets/:id` | Owner, own Open ticket | Edit own Open ticket |
| DELETE | `/api/tickets/:id` | Owner, own Open ticket | Delete own Open ticket |
| GET | `/api/admin/tickets` | Admin | List all tickets with filters/search |
| PATCH | `/api/admin/tickets/:id/status` | Admin | Update ticket status |

The logout implementation depends on the authentication strategy. If stateless access tokens are used without a server-side revocation mechanism, logout on the client alone does not invalidate a copied token. We will select and document the strategy before implementing authentication.

## 8. Deployment target

Proposed deployment for a small demonstration:

- React frontend: Vercel Hobby.
- Express backend: Render free web service, if the current plan and eligibility allow it.
- Database: MongoDB Atlas M0 free cluster, subject to current plan limits and regional availability.
- Source code: GitHub.

Free plans and quotas can change. We will verify current provider limits when deployment begins. A free backend service may sleep when idle and have a slower first request after inactivity. This setup is intended for a learning project/demo, not a production availability guarantee.

## 9. Repository layout

support-ticket-management/
backend/
frontend/
database/
    README.md
    sample-data/
docs/
    PROJECT_REQUIREMENTS.md
    PROJECT_ARCHITECTURE.md
    DATABASE_DESIGN.md
    API_DOCUMENTATION.md
postman/
.gitignore
README.md
```

MongoDB does not use SQL `CREATE TABLE` scripts. Database setup will instead be documented using MongoDB database/collection setup, Mongoose model definitions, indexes, and a repeatable admin-seeding script. Any sample data will be safe demo data only.

## 10. Implementation sequence

1. Finalize requirements and architecture.
2. Finalize MongoDB collection design and indexes.
3. Create the repository and documentation baseline.
4. Create the Atlas project/cluster and configure secure access.
5. Implement and test backend connection.
6. Implement authentication and role enforcement.
7. Implement user ticket APIs.
8. Implement admin ticket APIs.
9. Test all API flows and access-control cases in Postman.
10. Build the React frontend and connect it to the tested APIs.
11. Complete end-to-end checks, README, screenshots, and deployment.

## 11. Assignment alignment

The supplied assignment is the source of the mandatory functional requirements. The chosen MERN/MongoDB stack is a technology decision for this implementation; MongoDB is explicitly among the persistent database examples permitted by the assignment.

Mandatory workflows:
- Registration, login, logout, and seeded administrator.
- User ticket creation, own-ticket listing/details, and editing/deleting own Open tickets.
- Admin ticket listing, status/priority filters, title search, and status updates.
- Ticket title, description, priority, creator, status, and automatic timestamps.
- Responsive interface, validation, empty states, and success/failure messages.
- Server-side validation, password hashing, and backend access control.
- Git repository, README, database setup/schema, sample data, `.env.example`, and workflow screenshots or recording.

Optional bonus features:
- Dashboard counts by status.
- Pagination or sorting.
- Automated authentication or ticket-permission tests.
- Deployment demo.
