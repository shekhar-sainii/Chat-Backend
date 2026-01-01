const express = require("express");
const router = express.Router();

// versions
const v1Routes = require("./v1");

// version mapping
router.use("/v1", v1Routes);

// future
// router.use("/v2", v2Routes);

module.exports = router;
