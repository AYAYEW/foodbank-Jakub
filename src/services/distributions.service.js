const db = require("./db.service");
const weeklyLimit = require("../utils/weeklyLimit");
const expiration = require("../utils/expiration");

module.exports = {
    createDistribution: async (client_id, volunteer_id, items) => {
        // Weekly limit check
        const allowed = await weeklyLimit.check(client_id, items);
        if (!allowed.ok) throw new Error(allowed.message);

        // Expiration check
        for (const item of items) {
            const [rows] = await db.query(
                `SELECT expiration FROM inventory WHERE item_id = ?`,
                [item.item_id]
            );
            if (!rows.length) throw new Error("Item not found");

            if (expiration.isExpired(rows[0].expiration)) {
                throw new Error("Item is expired");
            }
        }

        // Create distribution
        const [result] = await db.query(
            `INSERT INTO distributions (client_id, volunteer_id)
             VALUES (?, ?)`,
            [client_id, volunteer_id]
        );

        const distribution_id = result.insertId;

        // Insert distribution items
        for (const item of items) {
            await db.query(
                `INSERT INTO distribution_items (distribution_id, item_id, quantity)
                 VALUES (?, ?, ?)`,
                [distribution_id, item.item_id, item.quantity]
            );
        }

        return true;
    },

    getAll: async () => {
        const [rows] = await db.query(
            `SELECT * FROM distributions ORDER BY distribution_date DESC`
        );
        return rows;
    },

    getByClient: async (client_id) => {
        const [rows] = await db.query(
            `SELECT d.*, di.item_id, di.quantity
             FROM distributions d
             LEFT JOIN distribution_items di ON d.distribution_id = di.distribution_id
             WHERE d.client_id = ?
             ORDER BY d.distribution_date DESC`,
            [client_id]
        );
        return rows;
    }
};
