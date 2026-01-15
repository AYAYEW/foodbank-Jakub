const db = require("./db.service");
const expiration = require("../utils/expiration");

module.exports = {
    getAll: async () => {
        const [rows] = await db.query(
            `SELECT *, 
                CASE 
                    WHEN expiration < CURDATE() THEN 'expired'
                    WHEN expiration < DATE_ADD(CURDATE(), INTERVAL 7 DAY) THEN 'expiring_soon'
                    ELSE 'fresh'
                END AS expiration_status
             FROM inventory
             WHERE is_active = 1`
        );
        return rows;
    },

    getOne: async (id) => {
        const [rows] = await db.query(
            `SELECT * FROM inventory WHERE item_id = ? AND is_active = 1`,
            [id]
        );
        return rows[0];
    },

    create: async (data) => {
        const { item_name, quantity, unit, expiration, category, barcode } = data;

        await db.query(
            `INSERT INTO inventory (item_name, quantity, unit, expiration, category, barcode)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [item_name, quantity, unit, expiration, category, barcode]
        );
    },

    update: async (id, data) => {
        const { item_name, quantity, unit, expiration, category } = data;

        await db.query(
            `UPDATE inventory
             SET item_name = ?, quantity = ?, unit = ?, expiration = ?, category = ?
             WHERE item_id = ?`,
            [item_name, quantity, unit, expiration, category, id]
        );
    },

    remove: async (id) => {
        await db.query(
            `UPDATE inventory SET is_active = 0 WHERE item_id = ?`,
            [id]
        );
    }
};
