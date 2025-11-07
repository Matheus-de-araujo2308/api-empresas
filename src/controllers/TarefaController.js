const Tarefa = require('../models/TarefaModel');
const Funcionario = require('../models/FuncionarioModel');
const Projeto = require('../models/ProjetoModel');

async function create(req, res) {
  try {
    const { responsavel, projeto } = req.body;
    const funcExists = await Funcionario.findById(responsavel);
    if (!funcExists) return res.status(404).json({ error: 'Funcionário responsável não encontrado' });

    const projetoExists = await Projeto.findById(projeto);
    if (!projetoExists) return res.status(404).json({ error: 'Projeto não encontrado' });

    const tarefa = await Tarefa.create(req.body);
    const populated = await tarefa.populate(['responsavel', 'projeto']);
    return res.status(201).json(populated);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function list(req, res) {
  try {
    const tarefas = await Tarefa.find().populate(['responsavel', 'projeto']);
    return res.json(tarefas);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function getById(req, res) {
  try {
    const { id } = req.params;
    const tarefa = await Tarefa.findById(id).populate(['responsavel', 'projeto']);
    if (!tarefa) return res.status(404).json({ error: 'Tarefa não encontrada' });
    return res.json(tarefa);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function update(req, res) {
  try {
    const { id } = req.params;
    if (req.body.responsavel) {
      const funcExists = await Funcionario.findById(req.body.responsavel);
      if (!funcExists) return res.status(404).json({ error: 'Funcionário responsável não encontrado' });
    }
    if (req.body.projeto) {
      const projetoExists = await Projeto.findById(req.body.projeto);
      if (!projetoExists) return res.status(404).json({ error: 'Projeto não encontrado' });
    }

    const tarefa = await Tarefa.findByIdAndUpdate(id, req.body, { new: true }).populate(['responsavel', 'projeto']);
    if (!tarefa) return res.status(404).json({ error: 'Tarefa não encontrada' });
    return res.json(tarefa);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function remove(req, res) {
  try {
    const { id } = req.params;
    const tarefa = await Tarefa.findByIdAndDelete(id);
    if (!tarefa) return res.status(404).json({ error: 'Tarefa não encontrada' });
    return res.json({ message: 'Tarefa removida' });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

module.exports = { create, list, getById, update, remove };
