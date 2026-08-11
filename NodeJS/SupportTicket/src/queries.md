# Queries for Ticket Management

## Open Tickets

```
SELECT * FROM tickets WHERE status = 'open';
```

## High-Prioity Tasks

```
SELECT * FROM tickets WHERE priority= 'High';
```

## Status updates

```
UPDATE tickets SET status="completed" WHERE= ticket_id=1;
INSERT INTO status_history(ticket_id,currentStatus,previousStatus,updateBy) VALUES(1,'completed','open',1);
```
## safe deletion
```
CREATE TABLE tickets(ticket_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, title VARCHAR(30) NOT NULL,ticket_desc TEXT,priority VARCHAR(10), status VARCHAR(10),cust_id INT NOT NULL, FOREIGN KEY(cust_id) REFERENCES customers(cust_id) ON DELETE CASCADE ,category_id INT NOT NULL, FOREIGN KEY(category_id) REFERENCES categories(category_id) ON DELETE CASCADE);

Add ON DELETE CASCADE to all foreign key references.

DELETE FROM tickets where ticket_id=1;

```
