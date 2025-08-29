# Node.js GraphQL API

This project implements a GraphQL API using Node.js, Apollo Server, and MongoDB with Mongoose.

## Project Overview

This is a GraphQL-based API that handles orders management. The project uses modern JavaScript with ES modules and implements a clean architecture pattern separating concerns into handlers, models, resolvers, and schema definitions.

## Tech Stack

| Technology    | Version | Description                                    |
|--------------|---------|------------------------------------------------|
| Node.js      | Runtime | JavaScript runtime environment                 |
| Apollo Server | 5.0.0   | GraphQL server implementation                 |
| GraphQL      | 16.11.0 | Query language and runtime for APIs           |
| Mongoose     | 8.18.0  | MongoDB object modeling tool                  |
| Axios        | 1.11.0  | Promise-based HTTP client                     |
| dotenv       | 17.2.1  | Environment variables management              |

## Project Structure

```
src/
├── app.mjs              # Main application entry point
├── database.mjs         # Database configuration
├── error_handler.mjs    # Error handling middleware
└── orders/             # Orders module
    ├── handlers.mjs    # Business logic handlers
    ├── models.mjs      # Mongoose models
    ├── resolvers.mjs   # GraphQL resolvers
    └── schema.mjs      # GraphQL schema definitions
```

## Client Usage

This project includes Axios for making HTTP requests. Here's how to consume the GraphQL API from a client:

```javascript
const axios = require('axios');

// Example: Querying orders
async function getOrders() {
  const response = await axios.post('http://localhost:4000/graphql', {
    query: `
      query {
        orders {
          id
          customerName
          status
          items {
            name
            quantity
            price
          }
        }
      }
    `
  });
  
  return response.data.data.orders;
}

// Example: Creating a new order
async function createOrder(orderData) {
  const response = await axios.post('http://localhost:4000/graphql', {
    query: `
      mutation CreateOrder($input: OrderInput!) {
        createOrder(input: $input) {
          id
          customerName
          status
        }
      }
    `,
    variables: {
      input: orderData
    }
  });

  return response.data.data.createOrder;
}
```

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (v4.4 or higher)
- npm (v8 or higher)

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/svadikari/nodejs_graphql.git
   cd nodejs_graphql
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory and add your environment variables:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   PORT=4000
   ```

## Running the Application

For development with auto-reload:
```bash
npm run dev
```

The GraphQL playground will be available at `http://localhost:4000/graphql`

## Features

- GraphQL API implementation
- MongoDB integration with Mongoose
- Orders management system
- Error handling middleware
- Hot reload during development

## API Documentation

### Queries
```graphql
# Get all orders
query {
  orders {
    id
    customerName
    orderDate
    status
    items {
      name
      quantity
      price
    }
  }
}

# Get a single order by ID
query {
  order(id: "orderId") {
    id
    customerName
    orderDate
    status
    items {
      name
      quantity
      price
    }
  }
}
```

### Mutations
```graphql
# Create a new order
mutation {
  createOrder(input: {
    customerName: "John Doe",
    items: [
      {
        name: "Product 1",
        quantity: 2,
        price: 29.99
      }
    ]
  }) {
    id
    customerName
    status
  }
}

# Update order status
mutation {
  updateOrderStatus(id: "orderId", status: "SHIPPED") {
    id
    status
  }
}
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.

## Author

Created by Shyam Vadikari

## Support

If you have any questions or need help with integration, please feel free to:
1. Open an issue
2. Create a discussion
3. Fork the project and submit a PR

## Links

- [Repository](https://github.com/svadikari/nodejs_graphql)
- [Issues](https://github.com/svadikari/nodejs_graphql/issues)