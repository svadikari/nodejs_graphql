# Node.js GraphQL API

This project implements a GraphQL API using Node.js, Apollo Server, and MongoDB with Mongoose.

## Project Overview

This is a GraphQL-based API that handles orders management. The project uses modern JavaScript with ES modules and implements a clean architecture pattern separating concerns into handlers, models, resolvers, and schema definitions.

## Tech Stack

- Node.js
- Apollo Server 5.0.0
- GraphQL 16.11.0
- Mongoose 8.18.0
- dotenv for environment configuration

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

## Prerequisites

- Node.js
- MongoDB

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

## Links

- [Repository](https://github.com/svadikari/nodejs_graphql)
- [Issues](https://github.com/svadikari/nodejs_graphql/issues)