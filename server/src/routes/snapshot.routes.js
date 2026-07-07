const express = require("express");

const SnapshotController = require("../controllers/SnapshotController");

const router = express.Router();

router.get("/", SnapshotController.getSnapshots);

module.exports = router;