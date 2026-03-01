const express = require("express");
const { criarItem, listarItems, obterItem, atualizarStatus, deletarItem } = require("../controllers/items.controller");

const router = express.Router();

router.post("/", criarItem);
router.get("/", listarItems);
router.get("/:id", obterItem);
router.patch("/:id/status", atualizarStatus);
router.delete("/:id", deletarItem);

module.exports = router;
