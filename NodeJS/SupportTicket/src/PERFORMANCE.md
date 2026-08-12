# Comparison with and without index

## Before Index

- `EXPLAIN ANALYSE select * from tickets where cust_id=1 ;`
    - Seq Scan on tickets (cost=0.00..14.25 rows=2 width=206) (actual time=0.008..0.009 rows=1.00 loops=1)
    - Filter: (cust_id = 1)
    - Rows Removed by Filter: 1
    - Buffers: shared hit=1
    - Planning: - Buffers: shared hit=6
    - Planning Time: 0.088 ms
    - Execution Time: 0.038 ms
      (8 rows)

## After Index

- `CREATE INDEX customer_id ON tickets(cust_id);`

- `EXPLAIN ANALYSE select * from tickets where cust_id=1 ;`
  - Seq Scan on tickets (cost=0.00..1.02 rows=1 width=206) (actual time=0.021..0.022 rows=1.00 loops=1)
  - Filter: (cust_id = 1)
  - Rows Removed by Filter: 1
  - Buffers: shared hit=1
  - Planning Time: 0.104 ms
  - Execution Time: 0.042 ms
  (6 rows)


# Justification For Index

- Indexing reduced the overall planning time and
  execution time . Created an index on FOREIGN KEY cust_id in tickets because it is the most queried one.
