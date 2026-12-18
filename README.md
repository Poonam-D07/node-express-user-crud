# User CRUD API
REST API using Node.js, Express, Sequelize and SQLite (MVC structure).

## Run
1. npm install
2. node index.js

## APIs
- POST /users
- GET /users
- GET /users/:id
- PUT /users/:id
- DELETE /users/:id


## Structure
config, controllers, middlewares, models, routes (MVC)

## Middlewares
- logger: logs every request
- validateUser: validates name and email
- errorHandler: centralized error handling (404, 409, 400, 500)
