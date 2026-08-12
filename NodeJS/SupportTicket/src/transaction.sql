BEGIN;
UPDATE tickets SET status="completed" WHERE= ticket_id=1;

INSERT INTO status_history(ticket_id,currentStatus,previousStatus,updateBy) VALUES(1,'completed','open',1);

INSERT INTO comments(text,ticket_id) VALUES ('status of ticket 1 changed to completed');

COMMIT;

-- Explicitly called a rollback
-- BEGIN;
-- UPDATE tickets SET status="completed" WHERE= ticket_id=1;
-- ROLLBACK;

-- COMMIT;