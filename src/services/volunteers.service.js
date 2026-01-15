const db = require("./db.service");

module.exports = {
    getAll: async () => {
        const [rows] = await db.query(
            `SELECT * FROM volunteers ORDER BY created_at DESC`
        );
        return rows;
    },

    getOne: async (id) => {
        const [rows] = await db.query(
            `SELECT * FROM volunteers WHERE volunteer_id = ?`,
            [id]
        );
        return rows[0];
    },

    create: async (data) => {
        const { user_id, name, birthdate, address, availability } = data;

        await db.query(
            `INSERT INTO volunteers (user_id, name, birthdate, address, availability)
             VALUES (?, ?, ?, ?, ?)`,
            [user_id, name, birthdate, address, JSON.stringify(availability)]
        );
    },

    update: async (id, data) => {
        const { name, birthdate, address, availability } = data;

        await db.query(
            `UPDATE volunteers
             SET name = ?, birthdate = ?, address = ?, availability = ?
             WHERE volunteer_id = ?`,
            [name, birthdate, address, JSON.stringify(availability), id]
        );
    },

    updateStatus: async (id, status) => {
        await db.query(
            `UPDATE volunteers SET status = ? WHERE volunteer_id = ?`,
            [status, id]
        );
    }
};
