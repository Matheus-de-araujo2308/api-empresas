const Projeto = require('../models/ProjetoModel');

async function create(req, res) {
  try {
    const projeto = await Projeto.create(req.body);
    return res.status(201).json(projeto);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function list(req, res) {
  try {
    const projetos = await Projeto.find();
    return res.json(projetos);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function getById(req, res) {
  try {
    const { id } = req.params;
    const projeto = await Projeto.findById(id);
    if (!projeto) return res.status(404).json({ error: 'Projeto não encontrado' });
    return res.json(projeto);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function update(req, res) {
  try {
    const { id } = req.params;
    const projeto = await Projeto.findByIdAndUpdate(id, req.body, { new: true });
    if (!projeto) return res.status(404).json({ error: 'Projeto não encontrado' });
    return res.json(projeto);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function remove(req, res) {
  try {
    const { id } = req.params;
    const projeto = await Projeto.findByIdAndDelete(id);
    if (!projeto) return res.status(404).json({ error: 'Projeto não encontrado' });
    return res.json({ message: 'Projeto removido' });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

module.exports = { create, list, getById, update, remove };
