# Express TypeScript CRUD API

Simple REST API with Express.js, TypeScript and MongoDB.

## Requirements

- Node.js (v16+)
- MongoDB (running on localhost:27017)

## Project Structure

```
src/
├── config/
│   └── database.ts
├── controllers/
│   └── resource.controller.ts
├── models/
│   └── resource.ts
├── routes/
│   ├── index.ts
│   └── resource.routes.ts
├── lib/
│   └── utils.ts
├── app.ts
└── server.ts
```

## Installation

1. **Install dependencies:**

```bash
npm install
```

2. **Create `.env` file:**

```bash
PORT=3000
MONGODB_URI=mongodb://localhost:27017/crud_db
```

3. **Start MongoDB:**

```bash
# Windows
net start MongoDB

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

4. **Run server:**

```bash
npm run dev
```

Server will run at: `http://localhost:3000`

## API Endpoints

**Base URL:** `http://localhost:3000/api/resources`

### 1. Create Resource

```
POST /api/resources
```

**Request Body:**

```json
{
  "name": "Dell Laptop",
  "description": "High performance laptop",
  "category": "Electronics",
  "status": "active",
  "price": 999.99,
  "tags": ["laptop", "dell"]
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "_id": "65abc123...",
    "name": "Dell Laptop",
    "description": "High performance laptop",
    "category": "Electronics",
    "status": "active",
    "price": 999.99,
    "tags": ["laptop", "dell"],
    "createdAt": "2024-01-10T12:00:00.000Z",
    "updatedAt": "2024-01-10T12:00:00.000Z"
  },
  "message": "Resource created successfully"
}
```

### 2. Get All Resources

```
GET /api/resources
```

**Query Parameters:**

- `category` - Filter by category
- `status` - Filter by status (active, inactive, pending)
- `minPrice`, `maxPrice` - Filter by price range
- `search` - Search in name or description
- `page`, `limit` - Pagination (default: page=1, limit=10)

**Examples:**

```
GET /api/resources
GET /api/resources?category=Electronics
GET /api/resources?status=active&page=1&limit=10
GET /api/resources?search=laptop&minPrice=500&maxPrice=2000
```

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "_id": "65abc123...",
      "name": "Dell Laptop",
      "description": "High performance laptop",
      "category": "Electronics",
      "status": "active",
      "price": 999.99,
      "tags": ["laptop", "dell"],
      "createdAt": "2024-01-10T12:00:00.000Z",
      "updatedAt": "2024-01-10T12:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "pages": 3
  }
}
```

### 3. Get Single Resource

```
GET /api/resources/:id
```

**Response:**

```json
{
  "success": true,
  "data": {
    "_id": "65abc123...",
    "name": "Dell Laptop",
    "description": "High performance laptop",
    "category": "Electronics",
    "status": "active",
    "price": 999.99,
    "tags": ["laptop", "dell"],
    "createdAt": "2024-01-10T12:00:00.000Z",
    "updatedAt": "2024-01-10T12:00:00.000Z"
  }
}
```

### 4. Update Resource

```
PUT /api/resources/:id
```

**Request Body:**

```json
{
  "price": 899.99,
  "status": "inactive"
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "_id": "65abc123...",
    "name": "Dell Laptop",
    "description": "High performance laptop",
    "category": "Electronics",
    "status": "inactive",
    "price": 899.99,
    "tags": ["laptop", "dell"],
    "createdAt": "2024-01-10T12:00:00.000Z",
    "updatedAt": "2024-01-10T13:00:00.000Z"
  },
  "message": "Resource updated successfully"
}
```

### 5. Delete Resource

```
DELETE /api/resources/:id
```

**Response:**

```json
{
  "success": true,
  "message": "Resource deleted successfully"
}
```

## Testing with Postman

### Setup

1. Download and install [Postman](https://www.postman.com/downloads/)
2. Create a new collection named "CRUD API"
3. Set base URL as variable: `{{base_url}}` = `http://localhost:3000/api/resources`

### 1. Create Resource

- **Method:** POST
- **URL:** `{{base_url}}`
- **Headers:**
  - `Content-Type: application/json`
- **Body (raw JSON):**

```json
{
  "name": "MacBook Pro",
  "description": "Apple laptop with M3 chip",
  "category": "Electronics",
  "status": "active",
  "price": 1999.99,
  "tags": ["apple", "laptop", "m3"]
}
```

- **Expected Status:** 201 Created

### 2. Get All Resources

- **Method:** GET
- **URL:** `{{base_url}}`
- **Expected Status:** 200 OK

**With Filters:**

- **URL:** `{{base_url}}?category=Electronics&status=active&page=1&limit=5`

**With Search:**

- **URL:** `{{base_url}}?search=laptop`

**With Price Range:**

- **URL:** `{{base_url}}?minPrice=1000&maxPrice=2000`

### 3. Get Single Resource

- **Method:** GET
- **URL:** `{{base_url}}/65abc123...` (replace with actual ID from Create response)
- **Expected Status:** 200 OK

**Tip:** Save the `_id` from Create response as a variable:

1. In Create request, go to "Tests" tab
2. Add script:

```javascript
var jsonData = pm.response.json();
pm.environment.set("resource_id", jsonData.data._id);
```

3. Use `{{resource_id}}` in subsequent requests

### 4. Update Resource

- **Method:** PUT
- **URL:** `{{base_url}}/{{resource_id}}`
- **Headers:**
  - `Content-Type: application/json`
- **Body (raw JSON):**

```json
{
  "price": 1799.99,
  "status": "inactive"
}
```

- **Expected Status:** 200 OK

### 5. Delete Resource

- **Method:** DELETE
- **URL:** `{{base_url}}/{{resource_id}}`
- **Expected Status:** 200 OK

### Testing Error Cases

**1. Invalid Resource ID (Get/Update/Delete):**

- **URL:** `{{base_url}}/invalid_id`
- **Expected Status:** 500 Internal Server Error

**2. Resource Not Found:**

- **URL:** `{{base_url}}/507f1f77bcf86cd799439011` (valid MongoDB ID that doesn't exist)
- **Expected Status:** 404 Not Found

**3. Validation Error (Create/Update):**

- **Body:**

```json
{
  "name": "AB",
  "description": "Too short name"
}
```

- **Expected Status:** 400 Bad Request
- **Response:**

```json
{
  "success": false,
  "error": "Validation error message"
}
```

### Postman Collection Tips

**Create Environment Variables:**

1. Click "Environments" → "Create Environment"
2. Add variables:
   - `base_url` = `http://localhost:3000/api/resources`
   - `resource_id` = (will be set automatically)

**Test Scripts Examples:**

For Create request (Tests tab):

```javascript
// Save resource ID
var jsonData = pm.response.json();
pm.environment.set("resource_id", jsonData.data._id);

// Validate response
pm.test("Status code is 201", function () {
  pm.response.to.have.status(201);
});

pm.test("Resource created successfully", function () {
  pm.expect(jsonData.success).to.be.true;
  pm.expect(jsonData.data).to.have.property("_id");
});
```

For Get All request (Tests tab):

```javascript
var jsonData = pm.response.json();

pm.test("Status code is 200", function () {
  pm.response.to.have.status(200);
});

pm.test("Returns array of resources", function () {
  pm.expect(jsonData.data).to.be.an("array");
});

pm.test("Has pagination info", function () {
  pm.expect(jsonData.pagination).to.have.property("total");
  pm.expect(jsonData.pagination).to.have.property("pages");
});
```

## Resource Schema

| Field       | Type   | Required | Description                               |
| ----------- | ------ | -------- | ----------------------------------------- |
| name        | String | Yes      | Name (3-100 characters)                   |
| description | String | Yes      | Description (max 500 characters)          |
| category    | String | Yes      | Category                                  |
| status      | String | No       | active/inactive/pending (default: active) |
| price       | Number | No       | Price (>= 0)                              |
| tags        | Array  | No       | Tags array                                |
| createdAt   | Date   | Auto     | Created timestamp                         |
| updatedAt   | Date   | Auto     | Updated timestamp                         |

## Common Issues

**MongoDB connection failed:**

```bash
# Check MongoDB status
sudo systemctl status mongod

# Start MongoDB
sudo systemctl start mongod
```

**Port 3000 already in use:**

- Change PORT in `.env` file

**Validation errors:**

- Check request body matches schema requirements
- Ensure name is 3-100 characters
- Ensure price is not negative
