const express = require("express");
const router = express.Router();
const hardwareController = require("../controllers/hardware.controller");
const auth = require("../middleware/auth.middleware");
const requireRole = require("../middleware/role.middleware");

router.use(auth);

router.post("/rfid", requireRole(["volunteer"]), hardwareController.scanRFID);
router.post("/barcode", requireRole(["volunteer", "admin"]), hardwareController.scanBarcode);

module.exports = router;
