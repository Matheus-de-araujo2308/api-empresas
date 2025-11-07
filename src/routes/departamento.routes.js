const express = require('express');
const router = express.Router();
const DepartamentoController = require('../controllers/DepartamentoController');
const { validateCreate, validateUpdate } = require('../validators/DepartamentoValidator');
const validateId = require('../validators/IDValidator');

router.post('/', validateCreate, DepartamentoController.create);
router.get('/', DepartamentoController.list);
router.get('/:id', validateId, DepartamentoController.getById);
router.put('/:id', validateId, validateUpdate, DepartamentoController.update);
router.delete('/:id', validateId, DepartamentoController.remove);

module.exports = router;
