const yup = require('yup');
const mongoose = require('mongoose');

const createSchema = yup.object().shape({
  titulo: yup.string().required('Título obrigatório'),
  descricao: yup.string().required('Descrição obrigatória'),
  data_inicio: yup.date().required('Data início obrigatória'),
  data_fim: yup.date().required('Data fim obrigatória')
    .test('is-after', 'Data fim deve ser posterior à data início', function(value) {
      const { data_inicio } = this.parent;
      if (!data_inicio || !value) return true;
      return new Date(value) > new Date(data_inicio);
    }),
  responsavel: yup.string().required('Responsável obrigatório').test('is-objectid', 'Responsável inválido', value => mongoose.Types.ObjectId.isValid(value)),
  projeto: yup.string().required('Projeto obrigatório').test('is-objectid', 'Projeto inválido', value => mongoose.Types.ObjectId.isValid(value))
});

const updateSchema = yup.object().shape({
  titulo: yup.string(),
  descricao: yup.string(),
  data_inicio: yup.date(),
  data_fim: yup.date().test('is-after', 'Data fim deve ser posterior à data início', function(value) {
    const { data_inicio } = this.parent;
    if (!data_inicio || !value) return true;
    return new Date(value) > new Date(data_inicio);
  }),
  responsavel: yup.string().test('is-objectid', 'Responsável inválido', value => !value || mongoose.Types.ObjectId.isValid(value)),
  projeto: yup.string().test('is-objectid', 'Projeto inválido', value => !value || mongoose.Types.ObjectId.isValid(value))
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
