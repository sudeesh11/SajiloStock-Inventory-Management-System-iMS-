# SajiloStock — Inventory Management System (IMS)

## Overview

SajiloStock is a backend Inventory Management System built with Node.js, Express.js, and MongoDB.

It provides RESTful APIs for managing products, categories, users, and inventory operations. The system includes JWT-based authentication and role-based authorization to control access to protected resources.

The primary goal of this project is to simplify inventory management by providing a structured way to manage products and track stock movements.

## Technology Stack

- **Runtime:** Node.js
- **Backend Framework:** Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **Authentication:** JSON Web Token (JWT)
- **Password Hashing:** bcrypt
- **Environment Configuration:** dotenv
- **API Testing:** Postman

## Features

- **User Authentication:** User registration and login.
- **JWT Authentication:** Secure authentication using JSON Web Tokens.
- **Role-Based Authorization:** Different access permissions for Admin and User roles.
- **Product Management:** Create, retrieve, update, and delete products.
- **Category Management:** Create, retrieve, update, and delete product categories.
- **Stock-In:** Increase product stock quantities.
- **Stock-Out:** Decrease product stock quantities.

## Architecture

SajiloStock follows the Model-View-Controller (MVC) architectural pattern, with separate routing and middleware layers to maintain a modular and organized backend structure.

The architecture separates the application into the following components:

- **Model:** Defines the data structure and handles database interactions using Mongoose.
- **View:** Since this project is a backend REST API, it does not contain a traditional frontend view layer. Instead, controllers return JSON responses to clients.
- **Controller:** Handles incoming requests, processes application logic, interacts with models, and sends appropriate responses.
- **Routes:** Defines API endpoints and maps incoming requests to their respective controller functions.
- **Middleware:** Handles authentication and role-based authorization before requests reach protected controller functions.

This separation of responsibilities improves code organization, maintainability, and scalability.

## Project Structure

```text
SajiloStock/
├── src/
│   ├── config/
│   │   ├── db.connect.js
│   │   └── env.config.js
│   ├── controller/
│   │   ├── category.controller.js
│   │   ├── product.controller.js
│   │   ├── stock.controller.js
│   │   └── user.controller.js
│   ├── middleware/
│   │   ├── auth.middleware.js
│   │   └── role.middleware.js
│   ├── models/
│   │   ├── category.model.js
│   │   ├── product.model.js
│   │   ├── stock.model.js
│   │   └── user.model.js
│   └── routes/
│       ├── category.routes.js
│       ├── product.routes.js
│       ├── stock.routes.js
│       └── user.routes.js
├── .gitignore
├── main.js
├── package.json
├── package-lock.json
└── README.md
```

### Directory Description

- **config:** Contains database connection and environment configuration.
- **controller:** Handles HTTP requests and application logic.
- **middleware:** Contains authentication and role-based authorization middleware.
- **models:** Defines database schemas and models using Mongoose.
- **routes:** Defines API endpoints and maps them to their respective controllers.
- **main.js:** Application entry point that initializes the Express server and database connection.

## Installation and Setup

### Prerequisites

Make sure you have the following installed or configured:

- [Node.js](https://nodejs.org/) (LTS version recommended)
- npm (comes with Node.js)
- [MongoDB Atlas](https://www.mongodb.com/products/platform/atlas-database) account
- [Git](https://git-scm.com/)
- [Postman](https://www.postman.com/) (for API testing)

### 1. Clone the Repository

```bash
git clone https://github.com/sudeesh11/SajiloStock-Inventory-Management-System-iMS-.git
cd SajiloStock-Inventory-Management-System-iMS-
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root directory:

```env
PORT=5001
DATABASE_CONNECTION_STRING=your_mongodb_atlas_connection_string
JWT_SECRET_KEY=your_secret_key
```

Replace the placeholder values with your actual configuration.

- **PORT:** Port on which the server runs.
- **DATABASE_CONNECTION_STRING:** MongoDB Atlas connection string.
- **JWT_SECRET_KEY:** Secret key used for JWT signing and verification.

**Note:** Never commit your `.env` file or expose your database credentials and JWT secret.

### 4. Start the Server

For development:

```bash
npm run dev
```

Or start the application directly:

```bash
npm start
```

## API Endpoints
The server will start on the configured port.

### HTTP Methods

| Method | Description |
|---|---|
| GET | Retrieve resources |
| POST | Create resources or perform operations |
| PATCH | Partially update existing resources |
| DELETE | Delete resources |

### User Routes

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/user/register` | Register a new user | Not Required |
| POST | `/user/login` | Authenticate an existing user | Not Required |

### Product Routes

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/product` | Create a new product | Required |
| GET | `/product` | Retrieve all products | Required |
| GET | `/product/:id` | Retrieve a product by ID | Required |
| PATCH | `/product/:id` | Update product details | Required |
| DELETE | `/product/:id` | Delete a product | Admin Only |

### Category Routes

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/category` | Create a new category | Not Required |
| GET | `/category` | Retrieve all categories | Not Required |
| GET | `/category/:id` | Retrieve a category by ID | Not Required |
| PATCH | `/category/:id` | Update category details | Not Required |
| DELETE | `/category/:id` | Delete a category | Not Required |

### Stock Routes

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/stock/in` | Increase product stock quantity | Required |
| POST | `/stock/out` | Decrease product stock quantity | Required |

**Note:** Replace `:id` with the actual MongoDB document ID when making requests. Protected endpoints require a valid JWT access token.

## Authentication and Authorization

SajiloStock uses JSON Web Tokens (JWT) to authenticate users and protect API endpoints.

### Authentication Process

1. Users register an account using their details.
2. Registered users log in using their email and password.
3. Upon successful login, the server generates a JWT access token.
4. The client includes the token in the Authorization header when accessing protected endpoints.
5. Authentication middleware verifies the token before allowing access to protected resources.

### Authorization

The system implements role-based authorization with two roles:

- **Admin:** Has administrative permissions, including the ability to delete products.
- **User:** Can access authenticated product and stock management operations, subject to route permissions.

### Authorization Header

For protected endpoints, include the JWT access token in the request header:

```http
Authorization: Bearer <your_access_token>
```

## API Request Examples

The following examples demonstrate how to interact with the SajiloStock API.

### User Registration

**POST** `/user/register`

```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### User Login

**POST** `/user/login`

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Create Product

**POST** `/product`

```json
{
  "name": "Wireless Keyboard",
  "description": "RGB backlit mechanical keyboard",
  "category": "CATEGORY_ID",
  "quantity": 25,
  "price": 3500
}
```

### Stock-In

**POST** `/stock/in`

```json
{
  "productId": "PRODUCT_ID",
  "quantity": 10
}
```

### Stock-Out

**POST** `/stock/out`

```json
{
  "productId": "PRODUCT_ID",
  "quantity": 5
}
```

**Note:** Replace placeholder IDs with valid MongoDB document IDs. Protected endpoints require a valid JWT access token.

## Pagination

SajiloStock supports pagination for retrieving records, allowing clients to request data in smaller sets.

Pagination uses the following query parameters:

| Parameter | Description | Default Value |
|---|---|---|
| `page` | Specifies the requested page number | 1 |
| `perPage` | Specifies the number of records per page | 10 |

**Example Request:**

```http
GET /product?page=1&perPage=10
```

## Database Models

SajiloStock uses MongoDB as its database and Mongoose as its Object Data Modeling (ODM) library.

The application contains the following models:

- **User Model:** Stores user information and authentication-related data.
- **Product Model:** Stores product details, including name, description, category, quantity, and price.
- **Category Model:** Stores product category information.
- **Stock Model:** Represents stock-related information used in stock-in and stock-out operations.

## Future Improvements

The following enhancements are planned for future development:

- Stock transaction history and reporting.
- Improved error handling and validation.
- Additional inventory analytics and reporting.
- Enhanced role-based access control.
- More comprehensive API testing.