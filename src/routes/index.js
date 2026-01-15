const express = require("express");
const router = express.Router();

router.use("/auth", require("./auth.routes"));
router.use("/admin", require("./admin.routes"));
router.use("/inventory", require("./inventory.routes"));
router.use("/distributions", require("./distributions.routes"));
router.use("/clients", require("./clients.routes"));
router.use("/volunteers", require("./volunteers.routes"));
router.use("/donors", require("./donors.routes"));
router.use("/hardware", require("./hardware.routes"));

module.exports = router;
