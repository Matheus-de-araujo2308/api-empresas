const Cargo = require('../models/CargoModel');

async function create(req, res) {
  try {
    const cargo = await Cargo.create(req.body);
    return res.status(201).json(cargo);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function list(req, res) {
  try {
    const cargos = await Cargo.find();
    return res.json(cargos);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function getById(req, res) {
  try {
    const { id } = req.params;
    const cargo = await Cargo.findById(id);
    if (!cargo) return res.status(404).json({ error: 'Cargo não encontrado' });
    return res.json(cargo);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function update(req, res) {
  try {
    const { id } = req.params;
    const cargo = await Cargo.findByIdAndUpdate(id, req.body, { new: true });
    if (!cargo) return res.status(404).json({ error: 'Cargo não encontrado' });
    return res.json(cargo);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function remove(req, res) {
  try {
    const { id } = req.params;
    const cargo = await Cargo.findByIdAndDelete(id);
    if (!cargo) return res.status(404).json({ error: 'Cargo não encontrado' });
    return res.json({ message: 'Cargo removido' });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

module.exports = { create, list, getById, update, remove };
