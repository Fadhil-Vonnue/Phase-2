# POSTGRESQL QUERIES

## CUSTOMERS TABLE

```
CREATE TABLE customers(cust_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, name VARCHAR(30) NOT NULL);
```

## CATEGORIES TABLE

```
CREATE TABLE categories(category_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, category VARCHAR(30) NOT NULL);
```

## TICKETS TABLE

```
CREATE TABLE tickets(ticket_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, title VARCHAR(30) NOT NULL,ticket_desc TEXT,priority VARCHAR(10), status VARCHAR(10),cust_id INT NOT NULL, FOREIGN KEY(cust_id) REFERENCES customers(cust_id),category_id INT NOT NULL, FOREIGN KEY(category_id) REFERENCES categories(category_id));
```

## USERABLE

```
CREATE TABLE users(user_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, name  VARCHAR(30) NOT NULL)
```

## ASSIGNMENTS TABLE

```
CREATE TABLE assignments(ticket_id INT NOT NULL, user_id INT NOT NULL,FOREIGN KEY(user_id) REFERENCES users(user_id) );
```

## STATUS_HISTORY TABLE

```
CREATE TABLE status_history(status_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,currentStatus VARCHAR(10) NOT NULL,previousState VARCHAR(10),ticket_id int NOT NULL, FOREIGN KEY(ticket_id) REFERENCES tickets(ticket_id),updatedBy INT NOT NULL, FOREIGN KEY(updatedBy) REFERENCES users(user_id));
```

## COMMENTS TABLE

```
CREATE TABLE comments (comment_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY NOT NULL,comment_text TEXT, ticket_id INT NOT NULL,FOREIGN KEY(ticket_id) REFERENCES tickets(ticket_id));
```
