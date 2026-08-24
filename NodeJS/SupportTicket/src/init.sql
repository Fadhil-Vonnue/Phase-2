\set ON_ERROR_STOP ON
BEGIN;

DROP TABLE IF EXISTS assignments, comments,status_history,tickets,categories,customers,users;
DROP SCHEMA IF EXISTS supportticket CASCADE;

CREATE SCHEMA supportticket
    CREATE TABLE customers(cust_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,email UNIQUE VARCHAR(30),password TEXT NOT NULL, name VARCHAR(30) NOT NULL)


    CREATE TABLE categories(category_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, category VARCHAR(30) NOT NULL)


    CREATE TABLE tickets(ticket_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, title VARCHAR(30) NOT NULL,ticket_desc TEXT,priority VARCHAR(10), status VARCHAR(10),cust_id INT NOT NULL, FOREIGN KEY(cust_id) REFERENCES customers(cust_id) ON DELETE CASCADE,category_id INT NOT NULL,created_At TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY(category_id) REFERENCES categories(category_id) ON DELETE CASCADE) 

    CREATE TABLE users(user_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, email UNIQUE VARCHAR(30),password TEXT NOT NULL,name  VARCHAR(30) NOT NULL, role ENUM("AGENT","ADMIN"))


    CREATE TABLE assignments(assignment_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY ,ticket_id INT NOT NULL, FOREIGN KEY(ticket_id) REFERENCES tickets(ticket_id) ON DELETE CASCADE, user_id INT NOT NULL,FOREIGN KEY(user_id) REFERENCES users(user_id) ON DELETE CASCADE )


    CREATE TABLE status_history(status_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,currentStatus VARCHAR(10) NOT NULL,previousStatus VARCHAR(10),ticket_id int NOT NULL, FOREIGN KEY(ticket_id) REFERENCES tickets(ticket_id) ON DELETE CASCADE,updatedBy INT NOT NULL, FOREIGN KEY(updatedBy) REFERENCES users(user_id) ON DELETE CASCADE)


    CREATE TABLE comments (comment_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY NOT NULL,comment_text TEXT, ticket_id INT NOT NULL,FOREIGN KEY(ticket_id) REFERENCES tickets(ticket_id) ON DELETE CASCADE);

SET search_path to supportticket;
INSERT INTO categories(category) VALUES ('TECHNICAL'),('GENERAL' ) RETURNING * ;


INSERT INTO customers(name) VALUES ('Max'),('Josh'),('John' ) RETURNING * ;


-- INSERT INTO tickets(title,ticket_desc,priority,status,cust_id,category_id) VALUES ('Ticket-1','THIS IS THE DESC OF THE TICKET ONE','High','open',1,1),('Ticket-2','THIS IS THE DESC OF THE TICKET TWO','Low','open',2,2 ) RETURNING * ;


-- INSERT INTO users(name) VALUES ('user-1'),('user-2'),('user-3' ) RETURNING * ;


-- INSERT INTO comments(comment_text,ticket_id) VALUES ('THIS IS THE COMMENT ONE ON TICKET ONE',1),('THIS IS THE COMMENT ONE ON TICKET TWO',2 ) RETURNING * ;


-- INSERT INTO assignments(ticket_id,user_id) VALUES (1,2),(2,1) RETURNING * ;


-- INSERT INTO status_history(currentStatus,previousStatus,ticket_id,updatedBy) VALUES('Done','Pending',1,2),('Done','Pending',2,1 ) RETURNING * ;


COMMIT;