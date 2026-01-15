const express = require("express");
const router = express.Router();
const distributionsController = require("../controllers/distributions.controller");
const auth = require("../middleware/auth.middleware");
const requireRole = require("../middleware/role.middleware");

router.use(auth);

router.post("/", requireRole(["volunteer"]), distributionsController.create);
router.get("/", requireRole(["admin"]), distributionsController.getAll);
router.get("/client/:id", requireRole(["admin", "volunteer"]), distributionsController.getByClient);
router.get("/me", requireRole(["client"]), distributionsController.getMine);

module.exports = router;
