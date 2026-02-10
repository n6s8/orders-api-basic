# Orders API - Basic Version

A simple REST API for managing orders. This is the starting point before adding pagination and filtering features.

## Features

- ✅ Basic CRUD operations for orders
- ✅ SQLite database
- ✅ Input validation
- ✅ Basic tests
- ❌ No pagination (to be added)
- ❌ No filtering (to be added)

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

## Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd orders-api-basic
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Seed the database**
   ```bash
   npm run seed
   ```

4. **Start the server**
   ```bash
   npm start
   ```

   For development mode:
   ```bash
   npm run dev
   ```

## API Endpoints

### Base URL
```
http://localhost:3000
```

### Health Check
```
GET /health
```

### Get All Orders
```
GET /api/orders
```
Returns all orders (no pagination or filtering).

**Response:**
```json
[
  {
    "id": 1,
    "customer_name": "John Doe",
    "product": "Laptop",
    "quantity": 1,
    "amount": 1299.99,
    "status": "completed",
    "order_date": "2026-01-15",
    "created_at": "2026-02-10 10:00:00"
  }
]
```

### Get Order by ID
```
GET /api/orders/:id
```

### Create Order
```
POST /api/orders
```

**Request Body:**
```json
{
  "customer_name": "John Doe",
  "product": "Laptop",
  "quantity": 1,
  "amount": 1299.99,
  "status": "pending",
  "order_date": "2026-02-10"
}
```

**Valid Status Values:** `pending`, `processing`, `completed`, `cancelled`

### Update Order
```
PUT /api/orders/:id
```

### Delete Order
```
DELETE /api/orders/:id
```

## Testing

Run tests:
```bash
npm test
```

## Database Schema

**Table: orders**

| Column | Type | Constraints |
|--------|------|-------------|
| id | INTEGER | PRIMARY KEY, AUTOINCREMENT |
| customer_name | TEXT | NOT NULL |
| product | TEXT | NOT NULL |
| quantity | INTEGER | NOT NULL |
| amount | DECIMAL(10,2) | NOT NULL |
| status | TEXT | NOT NULL, CHECK(status IN (...)) |
| order_date | TEXT | NOT NULL |
| created_at | TEXT | DEFAULT CURRENT_TIMESTAMP |

## Project Structure

```
orders-api-basic/
├── src/
│   ├── server.js       # Express app and routes
│   ├── database.js     # SQLite configuration
│   └── seed.js         # Database seeding
├── tests/
│   └── orders.test.js  # Basic tests
├── .env
├── .gitignore
├── package.json
└── README.md
```

## What's Missing (To Be Added)

This is a basic API. The following features need to be added:

- [ ] Pagination support (page, limit parameters)
- [ ] Server-side filtering (status, amount range, date range)
- [ ] Pagination metadata in response
- [ ] Comprehensive tests for pagination and filtering
- [ ] Updated documentation for new features

## License

ISC
