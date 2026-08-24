# Ticket support system

## Prerequisites

- Node.js 20+
- npm
- postgreSQL

## Run locally

```bash
cp .env.example .env
npm install
npm run setup:db
npm run dev
```

go to `http://127.0.0.1:8080/docs`

# API Reference

**Base URL:** `http://localhost:8080`

The API is used to manage support tickets, customers, users and ticket categories.

## Authentication

Most endpoints require a JWT token.

The token should be sent in the request header like this:

```text
Authorization: Bearer <your_jwt_token>
```

`/health` and `/login` do not require authentication.

---

## Health

### Check API Health

`GET /health`

Checks whether the API is running.

- Authentication: None.
- Responses:
    - 200 OK: API is running.

---

## Login

### Login User or Customer

`POST /login`

Used to login a customer, agent or admin.

- Authentication: None.
- Request Body: (application/json)

```json
{
    "email": "user1@gmail.com",
    "password": "password123",
    "role": "CUSTOMER"
}
```

- email (string, required): Email of the account.
- password (string, required): Password of the account.
- role (string, required): `CUSTOMER`, `AGENT` or `ADMIN`.
- Responses:
    - 200 OK: Login successful.

    ```json
    {
        "message": "Login successful",
        "token": "jwt token"
    }
    ```

    - 400 Bad Request: Required fields are missing.
    - 403 Forbidden: Account does not exist or password does not match.
    - 413 Request Body Too Large: Request body is larger than allowed.
    - 429 Too Many Requests: Too many login requests.
    - 500 Internal Server Error: Something went wrong while logging in.

---

## Customers

### Create Customer

`POST /customers/create`

Creates a new customer account.

- Authentication: None.
- Request Body: (application/json)

```json
{
    "name": "Customer 1",
    "email": "customer@gmail.com",
    "password": "password123"
}
```

- name (string, required): Customer name.
- email (string, required): Customer email.
- password (string, required): Customer password.
- Responses:
    - 200 OK: Customer created successfully and a token is returned.
    - 400 Bad Request: Required fields are missing.
    - 413 Request Body Too Large: Request body is larger than allowed.
    - 429 Too Many Requests: Too many requests.
    - 500 Internal Server Error: Failed to create customer.

---

## Users

### Register User

`POST /user/register`

Creates a new internal user. Only an admin can register a user.

- Authentication: BearerAuth required.
- Request Body: (application/json)

```json
{
    "name": "Agent 1",
    "email": "agent@gmail.com",
    "password": "password123",
    "role": "AGENT"
}
```

- name (string, required): Name of the user.
- email (string, required): User email.
- password (string, required): User password.
- role (string, required): Role of the user.
- Responses:
    - 200 OK: User created successfully.
    - 400 Bad Request: Invalid or missing user information.
    - 403 Forbidden: User is not an admin.
    - 413 Request Body Too Large: Request body is larger than allowed.
    - 429 Too Many Requests: Too many requests.
    - 500 Internal Server Error: Failed to create user.

---

## Categories

### Create Ticket Category

`POST /categories/create`

Creates a new category for tickets. Only an admin can create a category.

- Authentication: BearerAuth required.
- Request Body: (application/json)

```json
{
    "category": "Hardware support"
}
```

- category (string, required): Name of the category.
- Responses:
    - 200 OK: Category created successfully.
    - 400 Bad Request: Category is missing.
    - 401 Unauthorized: Invalid or missing token.
    - 403 Forbidden: User is not an admin.
    - 413 Request Body Too Large: Request body is larger than allowed.
    - 429 Too Many Requests: Too many requests.
    - 500 Internal Server Error: Failed to create category.

---

## Tickets

### Get All Tickets

`GET /tickets`

Gets tickets based on filters, pagination and sorting.

- Authentication: BearerAuth required.
- Query Parameters:
    - page (integer, optional): Page number.
    - pageSize (integer, optional): Number of tickets per page.
    - status (string, optional): `open`, `pending` or `completed`.
    - priority (string, optional): `high`, `medium` or `low`.
    - assignee (number, optional): User ID assigned to the ticket.
    - search (string, optional): Search by ticket title.
    - sortField (string, optional): `cust_id`, `category_id`, `title`, `ticket_desc` or `ticket_id`.
    - sortdirection (string, optional): `asc` or `desc`.

- Responses:
    - 200 OK: Tickets successfully retrieved.

    ```json
    {
        "data": [],
        "metadats": {
            "page": 1,
            "pageSize": 10,
            "totalItems": 0,
            "totalPages": 0,
            "orderBy": "ticket_id",
            "sortDirection": "asc"
        }
    }
    ```

    - 400 Bad Request: Invalid query parameters.
    - 401 Unauthorized: Invalid or missing token.
    - 413 Request Body Too Large: Request body is larger than allowed.
    - 429 Too Many Requests: Too many requests.
    - 500 Internal Server Error: Internal server error.

### View Ticket

`GET /tickets/{id}`

Gets the details of a ticket using its ID.

- Authentication: BearerAuth required.
- Path Parameters:
    - id (number, required): ID of the ticket.

- Responses:
    - 200 OK: Ticket details are returned.
    - 400 Bad Request: Ticket ID is not a number.
    - 401 Unauthorized: Invalid or missing token.
    - 403 Forbidden: User does not have access to the ticket.
    - 500 Internal Server Error: Failed to view ticket.

### Create Ticket

`POST /tickets`

Creates a new support ticket.

- Authentication: BearerAuth required.
- Request Body: (application/json)

```json
{
    "title": "Laptop won't boot",
    "ticket_desc": "Screen remains black when holding power key",
    "priority": "low",
    "category_id": 1,
    "cust_id": 1
}
```

- title (string, required): Title of the ticket.
- ticket_desc (string, required): Description of the problem.
- priority (string, required): Priority of the ticket.
- category_id (number, required): ID of the ticket category.
- cust_id (number, required): ID of the customer.
- Responses:
    - 200 OK: Ticket created successfully.
    - 400 Bad Request: Required fields are missing.
    - 401 Unauthorized: Invalid or missing token.
    - 413 Request Body Too Large: Request body is larger than allowed.
    - 429 Too Many Requests: Too many requests.
    - 500 Internal Server Error: Failed to create ticket.

### Update Ticket Status

`PATCH /tickets/status/{id}`

Updates the status of a ticket.

- Authentication: BearerAuth required.
- Path Parameters:
    - id (number, required): ID of the ticket.
- Request Body: (application/json)

```json
{
    "status": "completed"
}
```

- status (string, required): New status of the ticket.
- Responses:
    - 200 OK: Ticket status updated successfully.
    - 400 Bad Request: Invalid ticket ID or missing status.
    - 401 Unauthorized: Invalid or missing token.
    - 403 Forbidden: User does not have permission to update the ticket.
    - 413 Request Body Too Large: Request body is larger than allowed.
    - 429 Too Many Requests: Too many requests.
    - 500 Internal Server Error: Failed to update ticket status.

### Assign Ticket

`PATCH /tickets/assign/{id}`

Assigns a ticket to an internal user.

- Authentication: BearerAuth required.
- Path Parameters:
    - id (number, required): ID of the ticket.
- Request Body: (application/json)

```json
{
    "assignee": 1
}
```

- assignee (number, required): ID of the user to assign.
- Responses:
    - 200 OK: Ticket assigned successfully.
    - 400 Bad Request: Invalid ticket ID or missing assignee.
    - 401 Unauthorized: Invalid or missing token.
    - 403 Forbidden: User does not have permission to assign the ticket.
    - 413 Request Body Too Large: Request body is larger than allowed.
    - 429 Too Many Requests: Too many requests.
    - 500 Internal Server Error: Failed to assign ticket.

### Delete Ticket

`DELETE /tickets/{id}`

Deletes a ticket using its ID. Only an admin can delete a ticket.

- Authentication: BearerAuth required.
- Path Parameters:
    - id (number, required): ID of the ticket.
- Responses:
    - 200 OK: Ticket deleted successfully.
    - 400 Bad Request: Invalid ticket ID.
    - 401 Unauthorized: Invalid or missing token.
    - 403 Forbidden: User is not an admin.
    - 413 Request Body Too Large: Request body is larger than allowed.
    - 429 Too Many Requests: Too many requests.
    - 500 Internal Server Error: Failed to delete ticket.

---

## Response status codes

- 200: OK
- 204: No Content
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 413: Request Body Too Large
- 429: Too Many Requests
- 500: Internal Server Error
