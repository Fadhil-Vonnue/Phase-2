# Comparison with and without index

## Before Index

- `EXPLAIN ANALYSE select * from tickets;`
    - Seq Scan on tickets (cost=0.00..13.40 rows=340 width=206) (actual time=0.015..0.016 rows=2.00 loops=1)
        - Buffers: shared hit=1
    - Planning Time: 0.047 ms
    - Execution Time: 0.028 ms
      (4 rows)

- `EXPLAIN ANALYSE select * from tickets where ticketId = 2;`
    - Index Scan using tickets_pkey on tickets (cost=0.15..8.17 rows=1 width=206) (actual time=0.016..0.017 rows=1.00 loops=1)
        - Index Cond: (ticket_id = 2) - Index Searches: 1
        - Buffers: shared hit=2
    - Planning Time: 0.070 ms
    - Execution Time: 0.044 ms (6 rows)

## After Index

- `CREATE INDEX ticket_id ON tickets(ticketId);`

- `EXPLAIN ANALYSE select * from tickets;`
    - Seq Scan on tickets (cost=0.00..1.02 rows=1 width=206) (actual time=0.018..0.020 rows=1.00 loops=1)
    - Planning:
        - Buffers: shared hit=16 read=1
    - Planning Time: 0.183 ms
    - Execution Time: 0.016 ms (5 rows)

- `EXPLAIN ANALYSE select * from tickets where ticketId = 2;`
    - Seq Scan on tickets (cost=0.00..1.02 rows=1 width=206) (actual time=0.018..0.020 rows=1.00 loops=1)
        - Filter: (ticket_id = 2)
        - Rows Removed by Filter: 1
        - Buffers: shared hit=1
    - Planning Time: 0.110 ms
    - Execution Time: 0.037 ms (6 rows)

# Justification For Index

- Indexing reduced the overall planning time and
  execution time . Created an index on ticket_id because it is the most queried one.
