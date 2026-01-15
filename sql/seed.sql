USE foodbank;

INSERT INTO users (name, email, password, role, is_active)
VALUES
('Alice Client', 'client@example.com', '$2b$10$0p5X2q8x1dV7uQyq7n2Q0uX8m0vQ2j0Q8x7Yp4uQeJxq9lYpQy2y', 'client', 1),
('Bob Volunteer', 'volunteer@example.com', '$2b$10$9wL3uQp8x2V0qYp7n1Q4uO8xJ0vQ2m0Q8x7Yp4uQeJxq9lYpQy2y', 'volunteer', 1),
('Charlie Admin', 'admin@example.com', '$2b$10$7nQ2uX8p1vL0qYp7n1Q4uO8xJ0vQ2m0Q8x7Yp4uQeJxq9lYpQy2y', 'admin', 1),
('Diana Donor', 'donor@example.com', '$2b$10$4kP1uQx7vN0qYp7n1Q4uO8xJ0vQ2m0Q8x7Yp4uQeJxq9lYpQy2y', 'donor', 1);

INSERT INTO clients (user_id, name, birthdate, address, client_type, client_size, client_status, next_pickup_date)
VALUES
(1, 'Alice Client', '1990-05-12', '123 Green Street', 'regular', 3, 'active', CURDATE());

INSERT INTO volunteers (user_id, name, birthdate, address, availability, status)
VALUES
(2, 'Bob Volunteer', '1985-03-22', '45 Oak Road', '["Mon","Wed","Fri"]', 'active');

INSERT INTO donors (user_id, name, donor_type)
VALUES
(4, 'Diana Donor', 'individual');

INSERT INTO inventory (item_name, quantity, unit, expiration, category, barcode)
VALUES
('Rice', 50, 'kg', DATE_ADD(CURDATE(), INTERVAL 60 DAY), 'grains', '123456789012'),
('Beans', 30, 'kg', DATE_ADD(CURDATE(), INTERVAL 45 DAY), 'legumes', '987654321098'),
('Cooking Oil', 20, 'litre', DATE_ADD(CURDATE(), INTERVAL 90 DAY), 'oil', '555555555555'),
('Vegetables', 40, 'kg', DATE_ADD(CURDATE(), INTERVAL 7 DAY), 'produce', '222222222222');

INSERT INTO distributions (client_id, volunteer_id, distribution_date)
VALUES
(1, 2, DATE_SUB(CURDATE(), INTERVAL 2 DAY));

INSERT INTO distribution_items (distribution_id, item_id, quantity)
VALUES
(1, 1, 2),
(1, 2, 1);