const express = require("express");
const router = express.Router();
const inventoryController = require("../controllers/inventory.controller");
const auth = require("../middleware/auth.middleware");
const requireRole = require("../middleware/role.middleware");

router.use(auth);

router.get("/", requireRole(["admin", "volunteer"]), inventoryController.getAll);
router.get("/:id", requireRole(["admin", "volunteer"]), inventoryController.getOne);
router.post("/", requireRole(["admin"]), inventoryController.create);
router.put("/:id", requireRole(["admin", "volunteer"]), inventoryController.update);
router.delete("/:id", requireRole(["admin"]), inventoryController.remove);

module.exports = router;
