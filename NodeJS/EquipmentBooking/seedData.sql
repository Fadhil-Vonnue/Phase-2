BEGIN;
SET search_path TO equipment_booking;
INSERT INTO categories(category) VALUES ('construction'),('audio-visual'),('electronics') RETURNING * ;
INSERT INTO equipments(name, category_id) VALUES ('jack-hammer',1),('DSLR',2),('soldering-iron',3),('road-roller',1),('GoPro',2),('heat-gun',3) RETURNING * ;
INSERT INTO employees(name,email,role) VALUES ('Max','max@yahoo.com','Employee'),('Josh','josh@rocketmail.come','Employee'),('Ashley','ashley@gmail.com','Admin') RETURNING * ;
INSERT INTO bookings(equipment_id,emp_id) VALUES (1,2),(2,2),(3,1),(1,3)RETURNING * ;
INSERT INTO approvals(booking_id,emp_id)VALUES(1,3),(3,3),(4,3)RETURNING * ;
INSERT INTO maintenance_records(equipment_id,updatedBy) VALUES(3,3)RETURNING * ;
COMMIT;