const express = require("express");
const controller = require("../controllers/profileController");

const router = express.Router();

router.get("/", controller.getAllProfiles);
router.get("/:id", controller.getProfileById);
router.post("/", controller.createProfile);
router.put("/:id", controller.updateProfile);
router.delete("/:id", controller.deleteProfile);

module.exports = router;