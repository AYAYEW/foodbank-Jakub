const db = require("./db.service");
const logger = require("../utils/logger");

module.exports = {
    scanRFID: async (rfid) => {
        logger.hardware(`RFID scanned: ${rfid}`);

        const [rows] = await db.query(
            `SELECT * FROM clients WHERE rfid_tag = ?`,
            [rfid]
        );

        if (!rows.length) {
            return { found: false, message: "Unknown RFID tag" };
        }

        return { found: true, client: rows[0] };
    },

    scanBarcode: async (barcode) => {
        logger.hardware(`Barcode scanned: ${barcode}`);

        const [rows] = await db.query(
            `SELECT * FROM inventory WHERE barcode = ? AND is_active = 1`,
            [barcode]
        );

        if (!rows.length) {
            return { found: false, message: "Unknown barcode" };
        }

        return { found: true, item: rows[0] };
    }
};
