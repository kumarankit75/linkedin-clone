const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/auth.middleware");
const { getFeed } = require("../controllers/feed.controller");

router.get("/", authMiddleware, getFeed);

module.exports = router;
