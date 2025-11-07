const express = require('express');
const router = express.Router();
const FuncionarioController = require('../controllers/FuncionarioController');
const { validateCreate, validateUpdate } = require('../validators/FuncionarioValidator');
const validateId = require('../validators/IDValidator');

router.post('/', validateCreate, FuncionarioController.create);
router.get('/', FuncionarioController.list);
router.get('/:id', validateId, FuncionarioController.getById);
router.put('/:id', validateId, validateUpdate, FuncionarioController.update);
router.delete('/:id', validateId, FuncionarioController.remove);

module.exports = router;
