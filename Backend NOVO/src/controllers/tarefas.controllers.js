// src/controllers/tarefas.controllers.js

const prisma = require("../data/prisma");

// LISTAR
const listar = async (req, res) => {
    const tarefas = await prisma.tarefa.findMany({
        orderBy: { dataCriacao: "desc" }
    });

    return res.status(200).json(tarefas);
};

// CADASTRAR
const cadastrar = async (req, res) => {
    const data = req.body;

    const tarefa = await prisma.tarefa.create({
        data: {
            nome: data.nome,
            descricao: data.descricao,
            dataInicio: data.dataInicio 
                ? new Date(data.dataInicio) 
                : new Date(),
            dataTermino: data.dataTermino 
                ? new Date(data.dataTermino) 
                : new Date(),
            imagem: data.imagem
        }
    });

    return res.status(201).json(tarefa);
};

// BUSCAR POR ID
const buscar = async (req, res) => {
    const { id } = req.params;

    if (!id || isNaN(id)) {
        return res.status(400).json({ erro: "ID inválido" });
    }

    const tarefa = await prisma.tarefa.findUnique({
        where: { id: Number(id) }
    });

    return res.status(200).json(tarefa);
};

// ATUALIZAR
const atualizar = async (req, res) => {
    const { id } = req.params;
    const data = req.body;

    const tarefa = await prisma.tarefa.update({
        where: { id: Number(id) },
        data: {
            nome: data.nome,
            descricao: data.descricao,
            dataInicio: data.dataInicio 
                ? new Date(data.dataInicio) 
                : undefined,
            dataTermino: data.dataTermino 
                ? new Date(data.dataTermino) 
                : undefined,
            imagem: data.imagem
        }
    });

    return res.status(200).json(tarefa);
};

// EXCLUIR
const excluir = async (req, res) => {
    const { id } = req.params;

    const tarefa = await prisma.tarefa.delete({
        where: { id: Number(id) }
    });

    return res.status(200).json(tarefa);
};

module.exports = {
    cadastrar,
    listar,
    buscar,
    atualizar,
    excluir
};