const db = require("./db.service");

module.exports = {
    listUsers: async () => {
        const [rows] = await db.query(
            `SELECT user_id, name, email, role, is_active, created_at
             FROM users`
        );
        return rows;
    },

    assignRole: async (id, role) => {
        await db.query(
            `UPDATE users SET role = ? WHERE user_id = ?`,
            [role, id]
        );
    },

    deactivateUser: async (id) => {
        await db.query(
            `UPDATE users SET is_active = 0 WHERE user_id = ?`,
            [id]
        );
    },

    activateUser: async (id) => {
        await db.query(
            `UPDATE users SET is_active = 1 WHERE user_id = ?`,
            [id]
        );
    }
};
