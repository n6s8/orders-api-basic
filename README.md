# Orders API with Pagination & Filtering

A RESTful API for managing orders with **pagination**, **server-side filtering**, and full CRUD operations. Built with Node.js, Express, and SQLite.

## 🚀 Features

- ✅ Complete CRUD operations for orders
- ✅ **Pagination support** (page, limit parameters)
- ✅ **Advanced filtering** (status, amount range, date range)
- ✅ **Pagination metadata** (totalPages, hasNextPage, etc.)
- ✅ Input validation and error handling
- ✅ SQLite database with automatic initialization
- ✅ Comprehensive test suite (15 tests, 90%+ coverage)
- ✅ Seed script with 10 sample orders
- ✅ RESTful API design

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/n6s8/orders-api-basic.git
   cd orders-api-basic
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```
   PORT=3000
   NODE_ENV=development
   DB_PATH=./database/orders.db
   ```

4. **Initialize and seed the database**
   ```bash
   npm run seed
   ```

5. **Start the server**
   ```bash
   npm start
   ```

   For development with auto-reload:
   ```bash
   npm run dev
   ```

## 📡 API Endpoints

### Base URL
```
http://localhost:3000
```

---

### Health Check

```
GET /health
```

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2026-02-10T10:30:00.000Z"
}
```

---

### Get All Orders (with Pagination & Filtering)

```
GET /api/orders?page=1&limit=10&status=completed&minAmount=100&maxAmount=5000&startDate=2026-01-01&endDate=2026-02-28
```

#### Query Parameters

| Parameter | Type | Default | Range/Values | Description |
|-----------|------|---------|--------------|-------------|
| `page` | integer | 1 | ≥1 | Page number |
| `limit` | integer | 10 | 1-100 | Items per page (max: 100) |
| `status` | string | - | pending, processing, completed, cancelled | Filter by order status |
| `minAmount` | decimal | - | ≥0 | Minimum order amount |
| `maxAmount` | decimal | - | ≥0 | Maximum order amount |
| `startDate` | string | - | YYYY-MM-DD | Start date for order range |
| `endDate` | string | - | YYYY-MM-DD | End date for order range |

#### Example Requests

**Default pagination:**
```bash
curl http://localhost:3000/api/orders
```

**Custom pagination:**
```bash
curl "http://localhost:3000/api/orders?page=2&limit=5"
```

**Filter by status:**
```bash
curl "http://localhost:3000/api/orders?status=completed"
```

**Filter by amount range:**
```bash
curl "http://localhost:3000/api/orders?minAmount=500&maxAmount=2000"
```

**Filter by date range:**
```bash
curl "http://localhost:3000/api/orders?startDate=2026-01-01&endDate=2026-01-31"
```

**Combined filters with pagination:**
```bash
curl "http://localhost:3000/api/orders?page=1&limit=10&status=processing&minAmount=100&startDate=2026-02-01"
```

#### Response Format

**Success Response (200 OK):**
```json
{
  "data": [
    {
      "id": 1,
      "customer_name": "John Doe",
      "product": "Laptop",
      "quantity": 1,
      "amount": 1299.99,
      "status": "completed",
      "order_date": "2026-01-15",
      "created_at": "2026-02-10 10:30:00"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "totalOrders": 50,
    "totalPages": 5,
    "hasNextPage": true,
    "hasPreviousPage": false
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "error": "Invalid status value"
}
```

---

### Get Order by ID

```
GET /api/orders/:id
```

**Response (200 OK):**
```json
{
  "id": 1,
  "customer_name": "John Doe",
  "product": "Laptop",
  "quantity": 1,
  "amount": 1299.99,
  "status": "completed",
  "order_date": "2026-01-15",
  "created_at": "2026-02-10 10:30:00"
}
```

---

### Create Order

```
POST /api/orders
```

**Request Body:**
```json
{
  "customer_name": "Jane Doe",
  "product": "Smartphone",
  "quantity": 2,
  "amount": 1599.98,
  "status": "pending",
  "order_date": "2026-02-10"
}
```

**Valid Status Values:** `pending`, `processing`, `completed`, `cancelled`

**Response (201 Created):**
```json
{
  "id": 11,
  "customer_name": "Jane Doe",
  "product": "Smartphone",
  "quantity": 2,
  "amount": 1599.98,
  "status": "pending",
  "order_date": "2026-02-10",
  "message": "Order created successfully"
}
```

---

### Update Order

```
PUT /api/orders/:id
```

**Request Body (all fields optional):**
```json
{
  "status": "completed",
  "amount": 1699.98
}
```

**Response (200 OK):**
```json
{
  "message": "Order updated successfully",
  "id": 11
}
```

---

### Delete Order

```
DELETE /api/orders/:id
```

**Response (200 OK):**
```json
{
  "message": "Order deleted successfully",
  "id": 11
}
```

---

## 🧪 Testing

Run all tests with coverage:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

### Test Coverage

**Total: 15 comprehensive test cases**

✅ **Pagination Tests (5 tests)**
- Default pagination (page=1, limit=10)
- Custom pagination parameters
- Max limit enforcement (100)
- Invalid page numbers
- Pagination metadata validation

✅ **Filtering Tests (7 tests)**
- Status filter
- Invalid status validation
- Amount range filter
- Invalid amount validation
- Date range filter
- Invalid date format
- Combined filters with pagination

✅ **Edge Cases (2 tests)**
- Empty results handling
- Page beyond total pages

✅ **Basic CRUD (3 tests)**
- Health check
- Create order (valid)
- Create order (invalid)

**Coverage: 90%+**

---

## 📂 Project Structure

```
orders-api/
├── src/
│   ├── server.js           # Express app with pagination & filtering
│   ├── database.js         # SQLite configuration
│   └── seed.js            # Database seeding script
├── tests/
│   └── orders.test.js     # 15 comprehensive tests
├── database/
│   └── orders.db          # SQLite database (auto-created)
├── .env                   # Environment variables
├── .gitignore
├── package.json
└── README.md
```

---

## 💾 Database Schema

**Table: orders**

| Column | Type | Constraints |
|--------|------|-------------|
| id | INTEGER | PRIMARY KEY, AUTOINCREMENT |
| customer_name | TEXT | NOT NULL |
| product | TEXT | NOT NULL |
| quantity | INTEGER | NOT NULL |
| amount | DECIMAL(10,2) | NOT NULL |
| status | TEXT | NOT NULL, CHECK(status IN ('pending', 'processing', 'completed', 'cancelled')) |
| order_date | TEXT | NOT NULL |
| created_at | TEXT | DEFAULT CURRENT_TIMESTAMP |

---

## 🎯 Usage Examples

### Example 1: Get all completed orders with pagination

```bash
curl "http://localhost:3000/api/orders?status=completed&page=1&limit=10"
```

**Response:**
```json
{
  "data": [
    { "id": 1, "status": "completed", ... },
    { "id": 4, "status": "completed", ... }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "totalOrders": 25,
    "totalPages": 3,
    "hasNextPage": true,
    "hasPreviousPage": false
  }
}
```

### Example 2: Find high-value orders from January 2026

```bash
curl "http://localhost:3000/api/orders?minAmount=1000&startDate=2026-01-01&endDate=2026-01-31"
```

### Example 3: Get processing orders with small amounts

```bash
curl "http://localhost:3000/api/orders?status=processing&maxAmount=500&page=1&limit=20"
```

---

## 🔒 Error Handling

The API returns appropriate HTTP status codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `404` - Not Found
- `500` - Internal Server Error

### Common Validation Errors

**Invalid status:**
```json
{ "error": "Invalid status value" }
```

**Invalid amount:**
```json
{ "error": "Invalid minAmount value" }
```

**Invalid date format:**
```json
{ "error": "Invalid startDate format. Use YYYY-MM-DD" }
```

**Invalid page:**
```json
{ "error": "Page must be >= 1" }
```

---

## 🔐 Security Features

- ✅ **SQL Injection Protection**: Parameterized queries
- ✅ **Input Validation**: All parameters validated
- ✅ **Max Limit Enforcement**: Prevents large data requests (max 100)
- ✅ **Type Checking**: Numbers, dates, and enums validated
- ✅ **Error Handling**: No sensitive data in error messages

---

## 📝 Development Notes

### Seeding the Database

To reset and repopulate with 10 sample orders:
```bash
npm run seed
```

### Running in Development Mode

```bash
npm run dev
```

This uses nodemon for automatic server restart on file changes.

---

## 🐛 Troubleshooting

**Database locked error:**
- Ensure no other processes are using the database
- Check file permissions on `database/` directory

**Port already in use:**
- Change PORT in `.env` file
- Kill existing process: `lsof -ti:3000 | xargs kill`

**Tests failing:**
- Ensure database is initialized: `npm run seed`
- Check that no server is running during tests

---

## 📄 License

ISC

---

## 👥 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests: `npm test`
5. Submit a pull request

---