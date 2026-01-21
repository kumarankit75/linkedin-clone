const express = require("express");
const router = express.Router();
// const { registerUser } = require("../controllers/auth.controller");
const { registerUser, loginUser } = require("../controllers/auth.controller");

router.post("/register", registerUser);
router.post("/login", loginUser);

router.post("/register", registerUser);

module.exports = router;
