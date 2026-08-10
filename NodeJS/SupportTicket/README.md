# API Reference

**Base URL:** `http://localhost:8080`

| Method   | Endpoint               | Description                                   | Body                                                                     |
| -------- | ---------------------- | --------------------------------------------- | ------------------------------------------------------------------------ |
| `GET`    | `/tickets`             | To get all tickets                            | -                                                                        |
| `GET`    | `/tickets/t-id`        | To view a specific ticket                     | -                                                                        |
| `POST`   | `/tickets`             | To create a new ticket                        | { description:string,title:string,priority:"Hard" or "Medium" or "Low" } |
| `PATCH`  | `/tickets/status/t-id` | To update the status of specified ticket ID   | { status:"Completed" or "Pending" }                                      |
| `PATCH`  | `/tickets/assign/t-id` | To update assignee of the specified ticket ID | { assignee:string }                                                      |
| `DELETE` | `/tickets/t-id`        | To delete a ticket with the given ID          | -                                                                        |

## Response status codes

- 200: OK
- 204: No Content
- 404: Not Found
- 400: Bad Request
- 500: Internal Server Error
