const express = require('express');
const router = express.Router();
const TarefaController = require('../controllers/TarefaController');
const { validateCreate, validateUpdate } = require('../validators/TarefaValidator');
const validateId = require('../validators/IDValidator');

router.post('/', validateCreate, TarefaController.create);
router.get('/', TarefaController.list);
router.get('/:id', validateId, TarefaController.getById);
router.put('/:id', validateId, validateUpdate, TarefaController.update);
router.delete('/:id', validateId, TarefaController.remove);

module.exports = router;
