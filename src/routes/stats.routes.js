const express = require("express");
const { stats } = require("../controllers/items.controller");

const router = express.Router();

router.get("/", stats);

module.exports = router;
