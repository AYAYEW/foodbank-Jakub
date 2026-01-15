USE foodbank;

DELIMITER $$

CREATE TRIGGER trg_inventory_no_negative
BEFORE UPDATE ON inventory
FOR EACH ROW
BEGIN
    IF NEW.quantity < 0 THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Inventory cannot go negative';
    END IF;
END$$

DELIMITER ;

DELIMITER $$

CREATE TRIGGER trg_distribution_deduct_inventory
AFTER INSERT ON distribution_items
FOR EACH ROW
BEGIN
    UPDATE inventory
    SET quantity = quantity - NEW.quantity
    WHERE id = NEW.item_id;
END$$

DELIMITER ;

DELIMITER $$

CREATE TRIGGER trg_update_next_pickup
AFTER INSERT ON distributions
FOR EACH ROW
BEGIN
    UPDATE clients
    SET next_pickup_date = DATE_ADD(NEW.distribution_date, INTERVAL 7 DAY)
    WHERE id = NEW.client_id;
END$$

DELIMITER ;

DELIMITER $$

CREATE TRIGGER trg_log_hardware
AFTER INSERT ON hardware_logs
FOR EACH ROW
BEGIN
    INSERT INTO hardware_logs (type, payload)
    VALUES (NEW.type, NEW.payload);
END$$

DELIMITER ;