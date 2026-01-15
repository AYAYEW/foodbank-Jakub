const express = require("express");
const router = express.Router();
const donorsController = require("../controllers/donors.controller");
const auth = require("../middleware/auth.middleware");
const requireRole = require("../middleware/role.middleware");

router.use(auth);

router.get("/me", requireRole(["donor"]), donorsController.getMine);
router.get("/:id", requireRole(["admin"]), donorsController.getOne);
router.post("/", requireRole(["admin"]), donorsController.create);

module.exports = router;
