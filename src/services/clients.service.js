const db = require("./db.service");

module.exports = {
    getAll: async () => {
        const [rows] = await db.query(
            `SELECT * FROM clients ORDER BY created_at DESC`
        );
        return rows;
    },

    getToday: async () => {
        const [rows] = await db.query(
            `SELECT * FROM clients
             WHERE next_pickup_date = CURDATE()`
        );
        return rows;
    },

    getOne: async (id) => {
        const [rows] = await db.query(
            `SELECT * FROM clients WHERE client_id = ?`,
            [id]
        );
        return rows[0];
    },

    create: async (data) => {
        const { user_id, name, birthdate, address, client_type, client_size } = data;

        await db.query(
            `INSERT INTO clients (user_id, name, birthdate, address, client_type, client_size)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [user_id, name, birthdate, address, client_type, client_size]
        );
    },

    update: async (id, data) => {
        const { name, birthdate, address, client_type, client_size } = data;

        await db.query(
            `UPDATE clients
             SET name = ?, birthdate = ?, address = ?, client_type = ?, client_size = ?
             WHERE client_id = ?`,
            [name, birthdate, address, client_type, client_size, id]
        );
    },

    updateStatus: async (id, status) => {
        await db.query(
            `UPDATE clients SET client_status = ? WHERE client_id = ?`,
            [status, id]
        );
    },

    reschedulePickup: async (client_id, new_date) => {
        await db.query(
            `UPDATE clients SET next_pickup_date = ? WHERE client_id = ?`,
            [new_date, client_id]
        );
    }
};
