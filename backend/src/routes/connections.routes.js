const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/auth.middleware");

const { sendConnectionRequest } = require("../controllers/connections.controller");
const {

  acceptConnection,
  rejectConnection,
  listPendingRequests,
} = require("../controllers/connections.controller");


const {
//   sendConnectionRequest,
//   acceptConnection,
//   rejectConnection,
  listConnections,
} = require("../controllers/connections.controller");


router.post("/request", authMiddleware, sendConnectionRequest);
router.post("/accept", authMiddleware, acceptConnection);
router.post("/reject", authMiddleware, rejectConnection);

router.get("/", authMiddleware, listConnections);
router.get("/pending", authMiddleware, listPendingRequests);


// router.post("/request", authMiddleware, sendConnectionRequest);

module.exports = router;
