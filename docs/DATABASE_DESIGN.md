# Database Design — MongoDB Atlas

## 1. Purpose and scope

This document defines the initial persistent data model for the Support Ticket Management System.

The supplied assignment requires user authentication, a seeded administrator, user-owned tickets, admin ticket management, ticket title/description/priority/status/creator/timestamps, and backend-enforced permissions.

We will use **MongoDB Atlas** with **Mongoose** in the Express backend. The initial design uses two separate collections:

1. `users`
2. `tickets`

MongoDB is a document database, so these are collections and documents rather than SQL tables and rows. A ticket stores the creator's user ID as a reference to the corresponding user document.

## 2. Database and collection overview

**Database name:** `support_ticket_management`

| Collection | Purpose |
|---|---|
| `users` | Account details, password hash, and role |
| `tickets` | Ticket details and creator reference |

Relationship:

```text
users
  _id (ObjectId)
    |
    | one user can create many tickets
    |
tickets
  userId (ObjectId reference to users._id)
```

This is a one-to-many relationship: one user may create multiple tickets; each ticket has one creator.

## 3. `users` collection

### Document shape

```javascript
{
  _id: ObjectId,
  fullName: String,
  email: String,
  passwordHash: String,
  role: "User" | "Admin",
  createdAt: Date,
  updatedAt: Date
}
```

### Field specification

| Field | BSON/Mongoose type | Required | Rules / purpose |
|---|---|---:|---|
| `_id` | ObjectId | Yes | MongoDB-generated primary identifier |
| `fullName` | String | Yes | Trimmed; non-empty |
| `email` | String | Yes | Trimmed, normalized to lowercase, unique |
| `passwordHash` | String | Yes | Hashed password only; never store plaintext |
| `role` | String enum | Yes | `User` or `Admin`; default `User` |
| `createdAt` | Date | Yes | Automatically maintained by Mongoose timestamps |
| `updatedAt` | Date | Yes | Automatically maintained by Mongoose timestamps |

### User creation and security rules

- Public registration accepts the user's name, email, and password.
- The backend always assigns `role: "User"` during public registration.
- A role sent by the browser must be ignored or rejected; it must never elevate a registrant to Admin.
- The administrator account is created through a controlled seed script, not public registration.
- The seed script reads the administrator email and password from environment variables, hashes the password, and avoids creating a duplicate account.
- Never commit real credentials or production secrets.

## 4. `tickets` collection

### Document shape

```javascript
{
  _id: ObjectId,
  userId: ObjectId, // reference to users._id
  title: String,
  description: String,
  priority: "Low" | "Medium" | "High",
  status: "Open" | "In Progress" | "Resolved",
  createdAt: Date,
  updatedAt: Date
}
```

### Field specification

| Field | BSON/Mongoose type | Required | Rules / purpose |
|---|---|---:|---|
| `_id` | ObjectId | Yes | MongoDB-generated ticket identifier |
| `userId` | ObjectId | Yes | Reference to the creator in `users` |
| `title` | String | Yes | Trimmed; non-empty |
| `description` | String | Yes | Trimmed; non-empty |
| `priority` | String enum | Yes | `Low`, `Medium`, or `High` |
| `status` | String enum | Yes | `Open`, `In Progress`, or `Resolved`; default `Open` |
| `createdAt` | Date | Yes | Automatically maintained by Mongoose timestamps |
| `updatedAt` | Date | Yes | Automatically maintained by Mongoose timestamps |

### Ticket rules

- The backend obtains `userId` from the authenticated identity, never from an untrusted client-supplied creator ID.
- The backend sets the initial status to `Open`.
- The backend sets timestamps; clients cannot choose or overwrite them.
- A regular user may read only their own tickets.
- A regular user may edit or delete only their own tickets whose current status is `Open`.
- An administrator may view all tickets and update ticket status.
- Every ownership and role check must be enforced in backend code, not merely hidden in the UI.

## 5. Index plan

Indexes support uniqueness and common access patterns. We will create them through Mongoose schema index declarations or a repeatable database setup step.

| Collection | Index | Type | Reason |
|---|---|---|---|
| `users` | `{ email: 1 }` | Unique | Prevent duplicate accounts and speed up login lookup |
| `tickets` | `{ userId: 1, createdAt: -1 }` | Compound | Efficiently list one user's tickets newest first |
| `tickets` | `{ status: 1, priority: 1 }` | Compound | Support admin status/priority filtering |
| `tickets` | `{ title: 1 }` | Single | Support title lookup patterns where applicable |

A normal ascending title index does not automatically make arbitrary substring searches efficient. We will choose and document the actual title-search implementation when defining the API; for this small assignment, a validated and bounded case-insensitive search may be sufficient. We will review query plans before adding more complex search infrastructure.

## 6. Validation

Mongoose schema validation will define required fields, string trimming, enum values, and basic length limits. Express request validation will independently validate incoming payloads before database operations.

Validation requirements:
- `fullName`, `email`, `password`, `title`, and `description` must not be empty.
- Email must be normalized and valid.
- Password must meet the password policy selected for authentication.
- Priority must be one of `Low`, `Medium`, or `High`.
- Status must be one of `Open`, `In Progress`, or `Resolved`.
- IDs must be valid MongoDB ObjectIds before querying.
- Clients must not set `role`, `passwordHash`, `userId`, `createdAt`, or `updatedAt` through ordinary user-facing ticket/register payloads.

Exact length limits and password policy will be finalized in the API specification before implementation.

## 7. Example documents

These are illustrative examples only; they are not real credentials.

### Example user

```javascript
{
  _id: ObjectId("665000000000000000000001"),
  fullName: "Demo User",
  email: "demo.user@example.com",
  passwordHash: "<password-hash>",
  role: "User",
  createdAt: ISODate("2026-01-01T09:00:00.000Z"),
  updatedAt: ISODate("2026-01-01T09:00:00.000Z")
}
```

### Example ticket

```javascript
{
  _id: ObjectId("665000000000000000000101"),
  userId: ObjectId("665000000000000000000001"),
  title: "Unable to access dashboard",
  description: "The dashboard does not load after signing in.",
  priority: "High",
  status: "Open",
  createdAt: ISODate("2026-01-01T09:15:00.000Z"),
  updatedAt: ISODate("2026-01-01T09:15:00.000Z")
}
```

## 8. Admin seed strategy

The administrator is created by a backend seed script, for example `backend/scripts/seed-admin.js`.

Expected behavior:
1. Load configuration from environment variables.
2. Require an admin name, email, and password to be supplied securely.
3. Normalize the email.
4. Check whether an account with that email already exists.
5. If it does not exist, hash the password and create a user with `role: "Admin"`.
6. If it exists, do not silently overwrite its password or role.
7. Print a safe success/already-exists message without printing the password.

The seed script and its environment variable names will be documented before it is run. No real admin password belongs in source control or this document.

## 9. Environment configuration

The backend `.env.example` will document variable names without real values. Initial planned variables:

```dotenv
PORT=5000
NODE_ENV=development
MONGODB_URI=
JWT_SECRET=
JWT_EXPIRES_IN=
ADMIN_NAME=
ADMIN_EMAIL=
ADMIN_PASSWORD=
CLIENT_ORIGIN=
```

The final authentication configuration will be confirmed when we design the authentication API. Use a strong secret locally and in deployment settings. Never commit `.env`.

For MongoDB Atlas:
- Create a dedicated database user with only the permissions required by this application.
- Configure network access deliberately; avoid leaving broad network access enabled longer than needed.
- Use the Atlas connection string only in backend environment variables.
- Do not expose the connection string to React or browser code.

## 10. Database setup and scripts

MongoDB does not use SQL `CREATE TABLE` scripts. The equivalent database artifacts for this project will be:

- Mongoose `User` and `Ticket` model files.
- Schema-level validation and index declarations.
- A repeatable admin seed script.
- Optional sample-data seed script using clearly fictional records.
- A `database/README.md` explaining how to create/select the Atlas database and verify collections and indexes.

The database name and collections may be created automatically when the first documents are inserted. Indexes should be created deliberately and verified in Atlas.

## 11. Backup, deletion, and data lifecycle

For the assignment, ticket deletion is permitted only for the creator's own Open ticket. We will implement this permission check in the backend. We will not add ticket comments, attachments, audit history, or soft deletion unless the requirements are expanded and documented first.

Free database tiers may have limited backup and recovery capabilities. Do not treat a free demo cluster as the only copy of important production data.

## 12. Decisions to confirm before implementation

The following details are intentionally left for the next design step rather than silently assumed:

1. Exact minimum/maximum lengths for names, titles, and descriptions.
2. Password policy.
3. Authentication token/session and logout strategy.
4. Whether admin status changes should also be recorded in a separate audit/history collection. This is not required by the supplied assignment, so the initial design does not add it.
5. Whether admin listing needs pagination/sorting. These are optional bonus features in the assignment.

## 13. Assignment traceability

| Assignment requirement | Database support |
|---|---|
| Registration and seeded administrator | `users` collection and controlled seed script |
| New registrations are regular users | Backend-enforced `role: "User"` |
| Ticket title and description | `tickets.title`, `tickets.description` |
| Priority Low/Medium/High | `tickets.priority` enum |
| Creator | `tickets.userId` reference |
| Status Open/In Progress/Resolved | `tickets.status` enum |
| Creation/update timestamps | Mongoose timestamps |
| Users access only their tickets | `userId` ownership filter in backend queries |
| Admin views and manages all tickets | Admin authorization plus ticket queries |

The functional requirements above are derived from the supplied practical assignment. Indexes, collection naming, Mongoose, and the deployment approach are implementation design choices for this MongoDB version.
