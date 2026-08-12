\set ON_ERROR_STOP ON
BEGIN;

DROP SCHEMA IF EXISTS equipment_booking CASCADE;
DROP TYPE IF EXISTS employee_role; 
CREATE TYPE employee_role AS ENUM ('Employee','Admin');

CREATE SCHEMA equipment_booking
    CREATE TABLE employees(emp_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, name VARCHAR(30) NOT NULL, email VARCHAR(30) UNIQUE,role employee_role DEFAULT 'Employee')


    CREATE TABLE categories(category_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, category VARCHAR(30) NOT NULL)

    CREATE TABLE equipments(equipment_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, name VARCHAR(30) NOT NULL, category_id INT , FOREIGN KEY(category_id) REFERENCES categories(category_id))

    CREATE TABLE bookings(booking_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, emp_id INT NOT NULL, FOREIGN KEY(emp_id) REFERENCES employees(emp_id) ON DELETE CASCADE,equipment_id INT NOT NULL,booked_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY(equipment_id) REFERENCES equipments(equipment_id) ON DELETE CASCADE) 

    CREATE TABLE approvals(approval_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,booking_id INT, FOREIGN KEY(booking_id) REFERENCES bookings(booking_id) ON DELETE CASCADE, emp_id INT NOT NULL,FOREIGN KEY(emp_id) REFERENCES employees(emp_id) ON DELETE CASCADE )


    CREATE TABLE maintenance_records(maintenance_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,equipment_id int NOT NULL, FOREIGN KEY(equipment_id) REFERENCES equipments(equipment_id) ON DELETE CASCADE,updatedBy INT NOT NULL, FOREIGN KEY(updatedBy) REFERENCES employees(emp_id) ON DELETE CASCADE,maintenance_time TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP);


-- SET search_path to equipment_booking;
-- INSERT INTO categories(category) VALUES ('TECHNICAL'),('GENERAL' ) RETURNING * ;


-- INSERT INTO customers(name) VALUES ('Max'),('Josh'),('John' ) RETURNING * ;


-- INSERT INTO tickets(title,ticket_desc,priority,status,cust_id,category_id) VALUES ('Ticket-1','THIS IS THE DESC OF THE TICKET ONE','High','open',1,1),('Ticket-2','THIS IS THE DESC OF THE TICKET TWO','Low','open',2,2 ) RETURNING * ;


-- INSERT INTO users(name) VALUES ('user-1'),('user-2'),('user-3' ) RETURNING * ;


-- INSERT INTO comments(comment_text,ticket_id) VALUES ('THIS IS THE COMMENT ONE ON TICKET ONE',1),('THIS IS THE COMMENT ONE ON TICKET TWO',2 ) RETURNING * ;


-- INSERT INTO assignments(ticket_id,user_id) VALUES (1,2),(2,1) RETURNING * ;


-- INSERT INTO status_history(currentStatus,previousStatus,ticket_id,updatedBy) VALUES('Done','Pending',1,2),('Done','Pending',2,1 ) RETURNING * ;


COMMIT;