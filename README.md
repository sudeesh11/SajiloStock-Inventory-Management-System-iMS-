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