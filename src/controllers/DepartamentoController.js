const Departamento = require('../models/DepartamentoModel');

async function create(req, res) {
  try {
    const dep = await Departamento.create(req.body);
    return res.status(201).json(dep);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function list(req, res) {
  try {
    const deps = await Departamento.find();
    return res.json(deps);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function getById(req, res) {
  try {
    const { id } = req.params;
    const dep = await Departamento.findById(id);
    if (!dep) return res.status(404).json({ error: 'Departamento não encontrado' });
    return res.json(dep);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function update(req, res) {
  try {
    const { id } = req.params;
    const dep = await Departamento.findByIdAndUpdate(id, req.body, { new: true });
    if (!dep) return res.status(404).json({ error: 'Departamento não encontrado' });
    return res.json(dep);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function remove(req, res) {
  try {
    const { id } = req.params;
    const dep = await Departamento.findByIdAndDelete(id);
    if (!dep) return res.status(404).json({ error: 'Departamento não encontrado' });
    return res.json({ message: 'Departamento removido' });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

module.exports = { create, list, getById, update, remove };
