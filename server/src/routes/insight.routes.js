const express = require("express");

const router = express.Router();

const InsightController = require("../controllers/InsightController");

router.get("/", InsightController.getInsights);

module.exports = router;