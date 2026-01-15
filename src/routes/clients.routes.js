const express = require("express");
const router = express.Router();
const clientsController = require("../controllers/clients.controller");
const auth = require("../middleware/auth.middleware");
const requireRole = require("../middleware/role.middleware");

router.use(auth);

router.get("/", requireRole(["admin"]), clientsController.getAll);
router.get("/today", requireRole(["volunteer"]), clientsController.getToday);
router.get("/:id", requireRole(["admin", "volunteer", "client"]), clientsController.getOne);
router.post("/", requireRole(["admin"]), clientsController.create);
router.put("/:id", requireRole(["admin"]), clientsController.update);
router.patch("/:id/status", requireRole(["admin"]), clientsController.updateStatus);
router.patch("/me/pickup", requireRole(["client"]), clientsController.reschedulePickup);

module.exports = router;
