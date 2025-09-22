# Recipes CRUD API

A full-stack **Recipes Management Application** built using **Node.js**, **Express.js**, and **MongoDB (Mongoose)**.  
This project follows the **MVC pattern** and provides complete **CRUD operations** for recipes, with API documentation and sample requests.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Setup & Installation](#setup--installation)
- [Environment Variables](#environment-variables)
- [API Endpoints](#api-endpoints)
- [Postman Collection](#postman-collection)
- [Landing Page](#landing-page)
- [PDF Documentation](#pdf-documentation)
- [Deployment](#deployment)
- [License](#license)

---

## Features

- Create, Read, Update, Delete recipes
- Each recipe contains:
  - Title, Description
  - Ingredients
  - Steps
  - Prep & Cook Time
  - Servings & Tags
- Input validation using `express-validator`
- Error handling middleware
- MVC folder structure
- Postman API documentation included

---

## Tech Stack

- **Node.js** - Backend runtime
- **Express.js** - REST API framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **EJS** - Views
- **Postman** - API testing

---

## Setup & Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd recipes-app

2. Install dependencies:

npm install


3. Create a .env file in the root folder with:

NODE_ENV=development
PORT=5000
MONGODB_URI=your-mongodb-uri

4. Run the server locally:

npm run dev


5.  Visit http://localhost:5000
 to see the landing page.

Environment variables 
| Variable     | Description                          |
| ------------ | ------------------------------------ |
| NODE\_ENV    | Set to `development` or `production` |
| PORT         | Port number (default: 5000)          |
| MONGODB\_URI | MongoDB connection string            |

API END POINTS

| Endpoint           | Method | Description           |
| ------------------ | ------ | --------------------- |
| `/api/recipes`     | GET    | Get all recipes       |
| `/api/recipes/:id` | GET    | Get a recipe by ID    |
| `/api/recipes`     | POST   | Create a new recipe   |
| `/api/recipes/:id` | PUT    | Update a recipe by ID |
| `/api/recipes/:id` | DELETE | Delete a recipe by ID |
