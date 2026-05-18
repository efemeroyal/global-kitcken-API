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
- **Optional pagination** — Controlled via `limit` and `page` query params
- Schema-level validation (required fields, enums, type checks, min values)
- **Input sanitization & validation** — XSS prevention via escaping, type checking, length limits
- **CORS enabled** — Secure cross-origin requests from approved frontend origins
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

**Optional query params:**
- `?category=Dinner` — Filter by category
- `?limit=10&page=1` — Enable pagination (both params required together)

**Response without pagination:**

```json
{
  "success": true,
  "count": 2,
  "data": [...]
}
```

**Response with pagination:**

```json
{
  "success": true,
  "count": 10,
  "data": [...],
  "pagination": {
    "page": 1,
    "pages": 5,
    "total": 50
  }
}
```

**Examples:**
- Get all recipes: `GET /recipes`
- Filter by category: `GET /recipes?category=Dinner`
- Paginate results: `GET /recipes?limit=10&page=1`
- Filter + paginate: `GET /recipes?category=Breakfast&limit=5&page=2`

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

| Status | Meaning                         |
| ------ | ------------------------------- |
| 400    | Validation error or bad request |
| 404    | Recipe not found                |
| 500    | Internal server error           |

## Input Sanitization & Validation

All user inputs are validated and sanitized before reaching the database:

- **Trimming** — Removes leading/trailing whitespace
- **Escaping** — Converts HTML special characters (`<`, `>`, `&`, `"`, `'`) to prevent XSS attacks
- **Type validation** — Ensures correct data types (strings, arrays, integers)
- **Length limits** — Title (2-200 chars), Instructions (10-5000 chars)
- **Enum validation** — Only predefined values accepted for `difficulty` and `category`
- **Format validation** — MongoDB ObjectId format validated for recipe IDs

**Validation error response:**

```json
{
  "success": false,
  "error": "Validation failed",
  "details": [
    {
      "field": "title",
      "message": "Title must be at least 2 characters"
    }
  ]
}
```

## CORS Configuration

Cross-Origin Resource Sharing (CORS) is enabled to allow frontend applications from approved origins to make requests to this API:

**Allowed by default:**

- `http://localhost:3000` — Common backend/server port
- `http://localhost:5173` — Vite development server

**Custom origins:**
Set the `ALLOWED_ORIGINS` environment variable with comma-separated URLs:

```
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173,https://example.com
```

**Allowed methods:** `GET`, `POST`, `PATCH`, `DELETE`, `OPTIONS`

**Allowed headers:** `Content-Type`, `Authorization`

Credentials are enabled for cookie-based authentication.

## Pagination

Pagination is **optional** — you control when to use it:

**Without pagination:**
```bash
GET /recipes
GET /recipes?category=Dinner
```
Returns all matching recipes in a single response.

**With pagination:**
```bash
GET /recipes?limit=10&page=1
GET /recipes?limit=10&page=2
GET /recipes?category=Breakfast&limit=5&page=1
```
Both `limit` and `page` must be provided together. Returns:
- `limit`: Items per page (1-100)
- `page`: Page number (1-indexed)
- `total`: Total count of matching recipes
- `pages`: Total number of pages

**Pagination response:**
```json
{
  "success": true,
  "count": 10,
  "data": [...],
  "pagination": {
    "page": 1,
    "pages": 5,
    "total": 50
  }
}
```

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
│   ├── errorHandler.js     # Global error handler
│   └── recipeValidation.js # Input sanitization & validation rules
├── .env.example
├── .gitignore
└── package.json
```
