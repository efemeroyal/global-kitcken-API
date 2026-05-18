# The Global Kitchen API

A RESTful API for managing a digital cookbook — create, read, update, and delete recipes from a MongoDB database.

## Tech Stack

- **Runtime:** Node.js v18+
- **Framework:** Express.js
- **Database:** MongoDB (Atlas or Local) via Mongoose
- **Configuration:** dotenv

## Features

- Full CRUD for recipes
- Category-based filtering with a database index for fast lookups
- Schema-level validation (required fields, enums, type checks, min values)
- Global error handler — server never crashes on bad input
- Layered architecture: Routes → Controllers → Services → Models
- Non-blocking async/await for all database operations

## Installation & Setup

1. Clone the repository:
   ```bash
   git clone [your-repo-url]
   cd global-kitchen
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory:
   ```
   PORT=3000
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/global-kitchen
   ```

4. Start the server:
   ```bash
   # Production
   npm start

   # Development (auto-restart on file changes)
   npm run dev
   ```

## API Endpoints

### Get all recipes
```
GET /recipes
```
Optional query param: `?category=Dinner`

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [...]
}
```

---

### Get a single recipe
```
GET /recipes/:id
```

---

### Create a recipe
```
POST /recipes
Content-Type: application/json
```

**Body:**
```json
{
  "title": "Jollof Rice",
  "ingredients": ["rice", "tomatoes", "onion", "pepper", "palm oil"],
  "instructions": "Blend tomatoes and pepper. Fry in palm oil...",
  "cookingTime": 45,
  "difficulty": "Medium",
  "category": "Dinner"
}
```

Valid `difficulty` values: `Easy`, `Medium`, `Hard`

Valid `category` values: `Breakfast`, `Lunch`, `Dinner`, `Dessert`, `Snack`, `Appetizer`, `Soup`, `Salad`, `Beverage`, `Other`

---

### Update a recipe (partial update supported)
```
PATCH /recipes/:id
Content-Type: application/json
```

**Body (any subset of fields):**
```json
{
  "cookingTime": 35
}
```

---

### Delete a recipe
```
DELETE /recipes/:id
```

## Error Responses

All errors return:
```json
{
  "success": false,
  "error": "Description of what went wrong"
}
```

| Status | Meaning |
|--------|---------|
| 400 | Validation error or bad request |
| 404 | Recipe not found |
| 500 | Internal server error |

## Project Structure

```
global-kitchen/
├── app.js                  # Entry point, Express setup
├── config/
│   └── db.js               # Single shared MongoDB connection
├── routes/
│   └── recipeRoutes.js     # API endpoint definitions
├── controllers/
│   └── recipeController.js # Request/response cycle
├── services/
│   └── recipeService.js    # Business logic & DB queries
├── models/
│   └── recipeModel.js      # Mongoose schema & index
├── middleware/
│   ├── asyncWrapper.js     # Eliminates try/catch repetition
│   └── errorHandler.js     # Global error handler
├── .env.example
├── .gitignore
└── package.json
```
