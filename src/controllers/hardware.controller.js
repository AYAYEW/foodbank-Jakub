const hardwareService = require("../services/hardware.service");

module.exports = {
    scanRFID: async (req, res, next) => {
        try {
            const { rfid } = req.body;
            const result = await hardwareService.scanRFID(rfid);
            res.json(result);
        } catch (err) {
            next(err);
        }
    },

    scanBarcode: async (req, res, next) => {
        try {
            const { barcode } = req.body;
            const result = await hardwareService.scanBarcode(barcode);
            res.json(result);
        } catch (err) {
            next(err);
        }
    }
};
