const express = require("express");
const { loginLogisticsOfficer } = require("../controller/logisticController");
const router = express.Router();

router.post("/login", loginLogisticsOfficer);
module.exports = router;