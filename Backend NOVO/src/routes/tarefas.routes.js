// src/routes/tarefas.routes.js
const express = require("express");

const router = express.Router();

const { 
    cadastrar, 
    listar, 
    buscar, 
    atualizar, 
    excluir, 
} = require("../controllers/tarefas.controllers");

router.post("/", cadastrar);
router.get("/", listar);
router.get("/:id", buscar);
router.put("/:id", atualizar);
router.delete("/:id", excluir);

module.exports = router;