const express = require("express");
const router = express.Router();
const volunteersController = require("../controllers/volunteers.controller");
const auth = require("../middleware/auth.middleware");
const requireRole = require("../middleware/role.middleware");

router.use(auth);

router.get("/", requireRole(["admin"]), volunteersController.getAll);
router.get("/:id", requireRole(["admin"]), volunteersController.getOne);
router.post("/", requireRole(["admin"]), volunteersController.create);
router.put("/:id", requireRole(["admin"]), volunteersController.update);
router.patch("/:id/status", requireRole(["admin"]), volunteersController.updateStatus);

module.exports = router;
