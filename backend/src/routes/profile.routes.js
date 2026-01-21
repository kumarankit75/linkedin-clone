const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth.middleware");
const {
  getMyProfile,
  updateMyProfile,
  getMyPosts,
} = require("../controllers/profile.controller");

router.get("/me", auth, getMyProfile);
router.put("/me", auth, updateMyProfile);
router.get("/me/posts", auth, getMyPosts);

module.exports = router;
