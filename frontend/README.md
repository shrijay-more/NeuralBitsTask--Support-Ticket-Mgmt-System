# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


# Support Ticket Management System – Frontend

A responsive web application built with React that allows users to create and manage support tickets while providing administrators with tools to monitor and manage all submitted tickets.

The frontend communicates with a Node.js and Express.js backend through REST APIs and uses MongoDB Atlas for persistent data storage through the backend.

## Tech Stack

- **React** – Building the user interface
- **Vite** – Frontend development and build tool
- **React Router DOM** – Client-side routing and navigation
- **Axios** – Communicating with backend REST APIs
- **CSS3** – Styling and responsive layouts
- **JavaScript (ES6+)** – Application logic

## Features

### User Features

- Register a new account.
- Log in using email and password.
- View a personal dashboard.
- Create support tickets.
- View all personally submitted tickets.
- View individual ticket details.
- Edit tickets while their status is Open.
- Delete tickets while their status is Open.
- Log out of the application.

### Admin Features

- Log in using administrator credentials.
- Access the admin dashboard.
- View all tickets submitted by users.
- Search tickets by title.
- Filter tickets by status and priority.
- View ticket details and creator information.
- Update ticket status.

### Additional Features

- Responsive layouts for desktop and mobile devices.
- Form validation and error messages.
- Loading and empty states.
- Separate dashboards for users and administrators.
- Reusable React components.
- Organized, component-wise CSS files.

## Project Structure

```text
frontend/
├── public/
├── src/
│   ├── components/
│   │   ├── AdminTicketList.jsx
│   │   ├── AdminTicketList.css
│   │   ├── CreateTicket.jsx
│   │   ├── CreateTicket.css
│   │   ├── TicketList.jsx
│   │   └── TicketList.css
│   │
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Login.css
│   │   ├── Register.jsx
│   │   ├── UserDashboard.jsx
│   │   ├── AdminDashboard.jsx
│   │   ├── TicketDetails.jsx
│   │   ├── Dashboard.css
│   │   └── TicketDetails.css
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
└── vite.config.js
```

*Note: Update the structure above if your final folder or file names differ.*

## Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js
- npm
- Git

The backend server and MongoDB Atlas connection must also be configured and running.

### 1. Clone the Repository

```bash
git clone https://github.com/shrijay-more/NeuralBitsTask--Support-Ticket-Mgmt-System.git
```

### 2. Navigate to the Frontend Directory

```bash
cd NeuralBitsTask--Support-Ticket-Mgmt-System/frontend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

The frontend application will be available at:

http://localhost:5173

## Backend Configuration

The frontend communicates with the backend using Axios.

The API configuration is maintained in:

`src/services/api.js`

Current development configuration:

```javascript
import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

export default API;
```

Make sure the backend server is running on port `5000` before using the frontend.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run preview` | Previews the production build |

## Application Routes

| Route | Description |
|---|---|
| `/` | Login page |
| `/register` | User registration page |
| `/dashboard` | User dashboard |
| `/admin` | Admin dashboard |
| `/tickets/:id` | Ticket details page |

## Authentication

- Users authenticate using their registered email and password.
- The backend verifies credentials and generates a JWT.
- The frontend stores the authentication token and user information in local storage.
- Authenticated API requests include the JWT in the Authorization header.
- User and administrator experiences are determined by their account role.
- Logout clears the locally stored authentication information.

Backend authorization and permission checks are enforced by the server.

## Production Build

To create an optimized production build:

```bash
npm run build
```

The generated production files will be available in the `dist/` directory.

## Future Improvements

- Improve dashboard analytics and ticket statistics.
- Add pagination for large ticket lists.
- Add password reset functionality.
- Improve user notifications and feedback messages.
- Deploy the frontend and backend to production hosting platforms.

## Author

Developed as part of the Support Ticket Management System project.