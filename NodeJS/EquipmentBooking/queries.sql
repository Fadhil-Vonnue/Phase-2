-- Query to get unapproved bookings
SET search_path TO equipment_booking;

SELECT booking_id FROM bookings t1 LEFT JOIN approvals USING (booking_id) WHERE approval_id IS NULL;

-- Query to get count of approval per employee

SELECT emp_id , COUNT(*) FROM employees LEFT JOIN approvals USING (emp_id) WHERE approval_id IS NOT NULL GROUP BY ALL emp_id;

-- Query to get bookings per employee

SELECT emp_id ,name, COUNT(*) FROM employees JOIN bookings USING(emp_id) GROUP BY emp_id;

-- Equipment with most maintenance

SELECT name,COUNT(*) FROM equipments LEFT JOIN maintenance_records USING (equipment_id) GROUP BY equipment_id ORDER BY COUNT(*) DESC LIMIT 1;

-- Query to get Unbooked equipments

SELECT name FROM equipments LEFT JOIN bookings USING (equipment_id) WHERE booking_id IS NULL ;

-- Query to get category with no equipments

SELECT category FROM categories LEFT JOIN equipments USING (category_id) WHERE equipment_id IS NULL ;

-- Query to get count of bookings per category

SELECT category,COUNT(*) FROM categories JOIN equipments USING(category_id) JOIN bookings USING (equipment_id) GROUP BY category_id;

-- Query to get last maintained equipment
SELECT * FROM maintenance_records; 
SELECT * FROM maintenance_records JOIN equipments USING(equipment_id) ORDER BY maintenance_time DESC LIMIT 1;

-- Query to get bookings per equipments
SELECT * FROM bookings;
SELECT name, COUNT(*) FROM equipments JOIN bookings USING (equipment_id) GROUP BY (equipment_id);

-- Query to get no.of bookings for 'jack-hammer'

SELECT name,COUNT (*) FROM equipments JOIN bookings USING(equipment_id) WHERE name='jack-hammer' GROUP BY equipment_id;