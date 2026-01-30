# Accounts Collection API

This is an Accounts Collection API built with TypeScript and Express.js, designed to manage account information with strict validation and a functional programming paradigm.

## :gear: Technology Stack

*   **Language:** TypeScript
*   **Framework:** Express.js
*   **Validation:** Zod
*   **Database:** MongoDB (without Mongoose)

## :rocket: Features

*   Create new accounts with name and scope.
*   Update existing accounts.
*   Retrieve account statistics based on scope.
*   Retrieve single account by ID.
*   Retrieve all accounts.
*   Delete account by ID.

## :clipboard: API Endpoints

| Method | Endpoint                    | Description                                |
| :----- | :-------------------------- | :----------------------------------------- |
| `POST` | `/accounts`                 | Create a new account                       |
| `PUT`  | `/accounts/:id`             | Update an existing account by ID           |
| `GET`  | `/accounts/stats`           | Get statistics (counts by scope)           |
| `GET`  | `/accounts`                 | Get all accounts                           |
| `GET`  | `/accounts/:id`             | Get a single account by ID                 |
| `DELETE` | `/accounts/:id`           | Delete an account by ID                    |
| `GET`  | `/health`                   | Health check endpoint                      |

## :computer: Setup and Run

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd accounts_collection_api
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Environment Variables:**
    Create a `.env` file in the root directory based on `.env.example`.
    ```
    PORT=3000
    MONGO_URI=mongodb://localhost:27017/accountsdb
    ```
4.  **Run in development mode (with nodemon):**
    ```bash
    npm run dev
    ```
5.  **Build and run in production mode:**
    ```bash
    npm run build
    npm start
    ```

The API will be accessible at `http://localhost:<PORT>`.
