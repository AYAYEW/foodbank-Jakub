const db = require("./db.service");

module.exports = {
    getMine: async (user_id) => {
        const [rows] = await db.query(
            `SELECT * FROM donors WHERE user_id = ?`,
            [user_id]
        );
        return rows[0];
    },

    getOne: async (id) => {
        const [rows] = await db.query(
            `SELECT * FROM donors WHERE donor_id = ?`,
            [id]
        );
        return rows[0];
    },

    create: async (data) => {
        const { user_id, name, donor_type } = data;

        await db.query(
            `INSERT INTO donors (user_id, name, donor_type)
             VALUES (?, ?, ?)`,
            [user_id, name, donor_type]
        );
    }
};
