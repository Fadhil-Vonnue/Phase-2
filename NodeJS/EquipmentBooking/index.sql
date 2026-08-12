-- Before Indexing

EXPLAIN ANALYSE SELECT * FROM equipment WHERE name='jack-hammer'
--  Seq Scan on equipments  (cost=0.00..18.88 rows=4 width=86) (actual time=0.048..0.049 rows=1.00 loops=1)
--    Filter: ((name)::text = 'jack-hammer'::text)
--    Rows Removed by Filter: 5
--    Buffers: shared hit=1 dirtied=1
--  Planning:
--    Buffers: shared hit=63
--  Planning Time: 0.337 ms
--  Execution Time: 0.094 ms
-- (8 rows)

-- After Indexing
CREATE INDEX equip_name ON equipments(name);

EXPLAIN ANALYSE SELECT * FROM equipment WHERE name='jack-hammer'

--  Seq Scan on equipments  (cost=0.00..1.07 rows=1 width=86) (actual time=0.013..0.014 rows=1.00 loops=1)
--    Filter: ((name)::text = 'jack-hammer'::text)
--    Rows Removed by Filter: 5
--    Buffers: shared hit=1
--  Planning:
--    Buffers: shared hit=16 read=1
--  Planning Time: 0.295 ms
--  Execution Time: 0.029 ms
-- (8 rows)

-- Before Indexing

EXPLAIN ANALYSE SELECT * FROM employees WHERE name='Max'
--  Seq Scan on employees  (cost=0.00..15.25 rows=2 width=164) (actual time=0.035..0.036 rows=1.00 loops=1)
--    Filter: ((name)::text = 'Max'::text)
--    Rows Removed by Filter: 2
--    Buffers: shared hit=1 dirtied=1
--  Planning:
--    Buffers: shared hit=39
--  Planning Time: 0.195 ms
--  Execution Time: 0.056 ms
-- (8 rows)

-- After Indexing
CREATE INDEX emp_name ON employees(name);

EXPLAIN ANALYSE SELECT * FROM employees WHERE name='Max'
--  Seq Scan on employees  (cost=0.00..1.04 rows=1 width=164) (actual time=0.019..0.020 rows=1.00 loops=1)
--    Filter: ((name)::text = 'Max'::text)
--    Rows Removed by Filter: 2
--    Buffers: shared hit=1
--  Planning Time: 0.094 ms
--  Execution Time: 0.039 ms