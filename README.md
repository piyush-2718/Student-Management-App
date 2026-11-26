# Student Management App

A CRUD web application built with **Node.js, Express, EJS and MySQL**. It connects an Express server to a MySQL database to create, read, update and delete user records, and shows how routes, views and SQL queries work together.

<!-- Add a screenshot: ![All users page](screenshots/users.png) -->

## Features

- Home page showing the total number of users (`SELECT COUNT(*)`)
- View all users in a table
- Add a new user (username, email, password)
- Edit a username, with a password check before the update is applied
- Delete a user, with a confirmation prompt
- Sample data generation with `@faker-js/faker`

## Tech Stack

| Area | Technology |
|------|------------|
| Runtime | Node.js |
| Server framework | Express.js |
| Database | MySQL (`mysql2`) |
| Templating | EJS |
| Utilities | method-override, @faker-js/faker |

## Database Schema

```sql
CREATE TABLE user(
    id VARCHAR(50) PRIMARY KEY,
    username VARCHAR(50) UNIQUE,
    email VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(50) NOT NULL
);
```

The same schema is in `schema.sql`.

## Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/` | Home page with total user count |
| GET | `/user` | List all users |
| GET | `/user/new` | Form to add a user |
| POST | `/user` | Insert a new user |
| GET | `/user/:id/edit` | Form to edit a username |
| PATCH | `/user/:id` | Update the username (password required) |
| DELETE | `/user/:id` | Delete a user |

## Project Structure

```
Student-Management-App/
├── index.js          # Express server, MySQL connection, routes
├── schema.sql        # Table definition
├── package.json
└── views/
    ├── home.ejs      # Home page
    ├── showuser.ejs  # All users table
    ├── new.ejs       # Add user form
    └── edit.ejs      # Edit username form
```

## Getting Started

**Prerequisites:** [Node.js](https://nodejs.org/) and [MySQL](https://www.mysql.com/) installed and running.

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/Student-Management-App.git
cd Student-Management-App

# 2. Install dependencies
npm install
```

**3. Create the database and table**

```sql
CREATE DATABASE delta_app;
USE delta_app;
SOURCE schema.sql;
```

**4. Add your MySQL credentials** in the `mysql.createConnection({...})` block in `index.js` (host, user, password and database name).

**5. Start the server**

```bash
node index.js
```

Open **http://localhost:8080** in your browser.

## What I Learned

- Connecting a Node.js and Express app to a MySQL database
- Writing `SELECT`, `INSERT`, `UPDATE` and `DELETE` queries from backend routes
- Using parameterized queries (`?` placeholders) to pass values safely
- Structuring RESTful routes and rendering dynamic EJS views

## Future Improvements

- Move database credentials into environment variables (`.env`)
- Hash passwords (for example with bcrypt) instead of storing plain text
- Use parameterized queries in every route
- Add input validation, search and pagination
- Improve the UI styling

## Author

**Piyush Kumar**, B.Tech IT student at BPIT, Delhi
[GitHub](https://github.com/<your-username>) · [LinkedIn](<your-linkedin-url>)
