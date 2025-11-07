const Funcionario = require('../models/FuncionarioModel');
const Cargo = require('../models/CargoModel');
const Departamento = require('../models/DepartamentoModel');

async function create(req, res) {
  try {
    // verificar existência de Cargo e Departamento
    const { cargo, departamento } = req.body;
    const cargoExists = await Cargo.findById(cargo);
    if (!cargoExists) return res.status(404).json({ error: 'Cargo não encontrado' });

    const depExists = await Departamento.findById(departamento);
    if (!depExists) return res.status(404).json({ error: 'Departamento não encontrado' });

    const func = await Funcionario.create(req.body);
    const populated = await func.populate(['cargo', 'departamento']);
    return res.status(201).json(populated);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function list(req, res) {
  try {
    const funcs = await Funcionario.find().populate(['cargo', 'departamento']);
    return res.json(funcs);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function getById(req, res) {
  try {
    const { id } = req.params;
    const func = await Funcionario.findById(id).populate(['cargo', 'departamento']);
    if (!func) return res.status(404).json({ error: 'Funcionário não encontrado' });
    return res.json(func);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function update(req, res) {
  try {
    const { id } = req.params;

    // se vier cargo ou departamento, checar existência
    if (req.body.cargo) {
      const cargoExists = await Cargo.findById(req.body.cargo);
      if (!cargoExists) return res.status(404).json({ error: 'Cargo não encontrado' });
    }
    if (req.body.departamento) {
      const depExists = await Departamento.findById(req.body.departamento);
      if (!depExists) return res.status(404).json({ error: 'Departamento não encontrado' });
    }

    const func = await Funcionario.findByIdAndUpdate(id, req.body, { new: true }).populate(['cargo', 'departamento']);
    if (!func) return res.status(404).json({ error: 'Funcionário não encontrado' });
    return res.json(func);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function remove(req, res) {
  try {
    const { id } = req.params;
    const func = await Funcionario.findByIdAndDelete(id);
    if (!func) return res.status(404).json({ error: 'Funcionário não encontrado' });
    return res.json({ message: 'Funcionário removido' });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

module.exports = { create, list, getById, update, remove };
