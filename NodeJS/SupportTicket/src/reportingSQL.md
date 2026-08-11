# Reporting SQL Pack

## Count ticket by status

```
SELECT * FROM tickets GROUP BY status;
```

## Count ticket by assignee

```
SELECT t1.user_id, name,COUNT(*) FROM assignments t1 INNER JOIN users ON t1.user_id= users.user_id GROUP BY t1.user_id, users.name;
```

## Customers with more than 5 open tickets

```
SELECT cust_id, COUNT(*) AS open_tickets FROM tickets WHERE status='open' GROUP BY cust_id HAVING COUNT(*)>5;
```

## Users with no assigned tickets

```
SELECT user_id,t1.name FROM users t1 LEFT JOIN assignments USING (user_id) WHERE assignments.ticket_id IS NULL;
```

## Counts ticket by category and priority

```
SELECT categories.category,COUNT(*) FROM tickets LEFT JOIN categories USING (category_id) GROUP BY category_id,categories.category;
```

## Counts ticket by priority

```
SELECT priority,COUNT(*) FROM tickets GROUP BY priority;
```

## Oldest unresolved ticket

```
SELECT * FROM TICKETS WHERE status !='completed' ORDER BY created_At LIMIT 1;
```
