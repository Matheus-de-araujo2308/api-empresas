const yup = require('yup');
const mongoose = require('mongoose');

const enderecoSchema = yup.object().shape({
  cep: yup.string(),
  logradouro: yup.string(),
  numero: yup.string(),
  complemento: yup.string(),
  bairro: yup.string(),
  cidade: yup.string(),
  uf: yup.string()
});

const createSchema = yup.object().shape({
  nome: yup.string().required('Nome obrigatório'),
  cpf: yup.string().required('CPF obrigatório'),
  email: yup.string().email('Email inválido').required('Email obrigatório'),
  telefone: yup.string().required('Telefone obrigatório'),
  data_contratacao: yup.date().required('Data de contratação obrigatória'),
  data_nascimento: yup.date().required('Data de nascimento obrigatória'),
  genero: yup.string().required('Gênero obrigatório'),
  endereco: enderecoSchema.notRequired(),
  cargo: yup.string().required('Cargo obrigatório').test('is-objectid', 'Cargo inválido', value => mongoose.Types.ObjectId.isValid(value)),
  departamento: yup.string().required('Departamento obrigatório').test('is-objectid', 'Departamento inválido', value => mongoose.Types.ObjectId.isValid(value))
});

const updateSchema = yup.object().shape({
  nome: yup.string(),
  cpf: yup.string(),
  email: yup.string().email('Email inválido'),
  telefone: yup.string(),
  data_contratacao: yup.date(),
  data_nascimento: yup.date(),
  genero: yup.string(),
  endereco: enderecoSchema,
  cargo: yup.string().test('is-objectid', 'Cargo inválido', value => !value || mongoose.Types.ObjectId.isValid(value)),
  departamento: yup.string().test('is-objectid', 'Departamento inválido', value => !value || mongoose.Types.ObjectId.isValid(value))
});

function validateCreate(req, res, next) {
  createSchema.validate(req.body, { abortEarly: false })
    .then(() => next())
    .catch(err => res.status(400).json({ errors: err.errors }));
}

function validateUpdate(req, res, next) {
  updateSchema.validate(req.body, { abortEarly: false })
    .then(() => next())
    .catch(err => res.status(400).json({ errors: err.errors }));
}

module.exports = { validateCreate, validateUpdate };
