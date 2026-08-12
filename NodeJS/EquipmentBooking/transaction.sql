BEGIN;
SET search_path TO equipment_booking;

DELETE FROM approvals WHERE booking_id=1 RETURNING *;
DELETE FROM bookings WHERE booking_id=1 RETURNING *;
COMMIT;