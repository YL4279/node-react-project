# Node React - Chinese Sale 🛏️

A full-stack e-commerce web application for a bedding store, built with React and Node.js.

## Tech Stack

**Frontend**
- React 19 + React Router DOM
- Redux Toolkit (state management)
- PrimeReact (UI components)
- JWT authentication (client-side)

**Backend**
- Node.js + Express 5
- MongoDB + Mongoose
- JWT + bcrypt (authentication & password hashing)
- CORS, dotenv

## Features

- User registration & login (JWT-based)
- Product catalog with detail pages
- Shopping basket / cart
- Payment page
- Admin panel for product management
- Promo banner with rotating messages
- Role-based access control (admin / user)

## Project Structure

```
NodeReact/
├── client/          # React frontend
│   └── src/
│       ├── components/   # Layout, Navbar, Footer, Home, About
│       ├── features/     # auth, basket, payment, products
│       └── app/          # Redux store & API slice
└── server/          # Node.js backend
    ├── routers/     # user, product, basket routes
    ├── controller/  # business logic
    ├── models/      # Mongoose schemas
    ├── middleware/  # JWT & admin verification
    └── config/      # DB connection, CORS options
```

## Getting Started

### Prerequisites
- Node.js
- MongoDB (local or Atlas)

### Installation

1. **Clone the repo**
   ```bash
   git clone https://github.com/YL4279/node-react-project.git
   cd node-react-project
   ```

2. **Install server dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install client dependencies**
   ```bash
   cd ../client
   npm install
   ```

4. **Configure environment variables**

   Create a `.env` file in the `server/` folder:
   ```env
   PORT=2005
   MONGO_URI=your_mongodb_ction_string
   ACCESS_TOKEN_SECRET=your_jwt_secret
   REFRESH_TOKEN_SECRET=your_refresh_secret
   ```

### Running the App

**Start the server** (from `server/`):
```bash
npm run dev
```

**Start the client** (from `client/`):
```bash
npm start
```

The client runs on `http://localhost:3000` and the server on `http://localhost:2005`.
