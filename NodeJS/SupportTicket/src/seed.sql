\set ON_ERROR_STOP ON
BEGIN;
SET search_path to supportticket;
INSERT INTO categories(category) VALUES ('TECHNICAL'),('GENERAL' ) RETURNING * ;


INSERT INTO customers(name) VALUES ('Max'),('Josh'),('John' ) RETURNING * ;


INSERT INTO tickets(title,ticket_desc,priority,status,cust_id,category_id) VALUES ('Ticket-1','THIS IS THE DESC OF THE TICKET ONE','High','open',1,1),('Ticket-2','THIS IS THE DESC OF THE TICKET TWO','Low','open',2,2 ) RETURNING * ;


INSERT INTO users(name,email) VALUES ('user-1'),('user-2'),('user-3' ) RETURNING * ;


INSERT INTO comments(comment_text,ticket_id) VALUES ('THIS IS THE COMMENT ONE ON TICKET ONE',1),('THIS IS THE COMMENT ONE ON TICKET TWO',2 ) RETURNING * ;


INSERT INTO assignments(ticket_id,user_id) VALUES (1,2),(2,1) RETURNING * ;


INSERT INTO status_history(currentStatus,previousStatus,ticket_id,updatedBy) VALUES('Done','Pending',1,2),('Done','Pending',2,1 ) RETURNING * ;
COMMIT;