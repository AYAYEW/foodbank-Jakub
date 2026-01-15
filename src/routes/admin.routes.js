const express = require("express");
const router = express.Router();
const adminController = require("../controllers/admin.controller");
const auth = require("../middleware/auth.middleware");
const requireRole = require("../middleware/role.middleware");

router.use(auth);

router.get("/users", requireRole(["admin"]), adminController.listUsers);
router.patch("/users/:id/role", requireRole(["admin"]), adminController.assignRole);
router.patch("/users/:id/deactivate", requireRole(["admin"]), adminController.deactivateUser);
router.patch("/users/:id/activate", requireRole(["admin"]), adminController.activateUser);

module.exports = router;
