USE foodbank;

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);

CREATE INDEX idx_clients_user_id ON clients(user_id);
CREATE INDEX idx_clients_status ON clients(client_status);
CREATE INDEX idx_clients_next_pickup ON clients(next_pickup_date);

CREATE INDEX idx_volunteers_user_id ON volunteers(user_id);
CREATE INDEX idx_volunteers_status ON volunteers(status);

CREATE INDEX idx_donors_user_id ON donors(user_id);

CREATE INDEX idx_inventory_name ON inventory(item_name);
CREATE INDEX idx_inventory_category ON inventory(category);
CREATE INDEX idx_inventory_expiration ON inventory(expiration);

CREATE INDEX idx_distributions_client_id ON distributions(client_id);
CREATE INDEX idx_distributions_volunteer_id ON distributions(volunteer_id);
CREATE INDEX idx_distributions_date ON distributions(distribution_date);

CREATE INDEX idx_dist_items_distribution_id ON distribution_items(distribution_id);
CREATE INDEX idx_dist_items_item_id ON distribution_items(item_id);

CREATE INDEX idx_hwlogs_type ON hardware_logs(type);