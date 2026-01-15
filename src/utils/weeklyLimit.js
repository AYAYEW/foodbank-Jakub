const db = require("../services/db.service");

module.exports = {
    check: async (client_id, items) => {
        const limit = parseInt(process.env.WEEKLY_LIMIT || "5");

        const [rows] = await db.query(
            `SELECT SUM(di.quantity) AS total
             FROM distributions d
             JOIN distribution_items di ON d.distribution_id = di.distribution_id
             WHERE d.client_id = ?
             AND d.distribution_date >= DATE_SUB(NOW(), INTERVAL 7 DAY)`,
            [client_id]
        );

        const used = rows[0].total || 0;
        const requested = items.reduce((sum, i) => sum + i.quantity, 0);

        if (used + requested > limit) {
            return {
                ok: false,
                message: `Weekly limit exceeded. Used: ${used}, Requested: ${requested}, Limit: ${limit}`
            };
        }

        return { ok: true };
    }
};
