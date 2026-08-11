\set ON_ERROR_STOP ON
BEGIN;
-- Reporting SQL Pack
-- Count ticket by status

SELECT 'Count ticket by status' as query;
SELECT status,COUNT(*) FROM tickets GROUP BY status;


SELECT 'Count ticket by assignee' as query;


SELECT t1.user_id, name,COUNT(*) FROM assignments t1 INNER JOIN users ON t1.user_id= users.user_id GROUP BY t1.user_id, users.name;


SELECT 'Customers with more than 5 open tickets' as query;


SELECT cust_id, COUNT(*) AS open_tickets FROM tickets WHERE status='open' GROUP BY cust_id HAVING COUNT(*)>5;




SELECT 'Users with no assigned tickets' as query;


SELECT user_id,t1.name FROM users t1 LEFT JOIN assignments USING (user_id) WHERE assignments.ticket_id IS NULL;

-- Left join of assignments on users table gives all users and their assigned tickets, if theres no ticket it will have a null value. We can find the user without any assigned tickets by checking if any record has ticket_id null

SELECT 'Counts ticket by category and priority' as query;


SELECT categories.category,COUNT(*) FROM tickets LEFT JOIN categories USING (category_id) GROUP BY category_id,categories.category;


SELECT 'Counts ticket by priority' as query;


SELECT priority,COUNT(*) FROM tickets GROUP BY priority;

SELECT 'Oldest unresolved ticket' as query;

SELECT * FROM TICKETS WHERE status !='completed' ORDER BY created_At LIMIT 1;
COMMIT;