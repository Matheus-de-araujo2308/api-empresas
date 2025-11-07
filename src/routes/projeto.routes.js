const express = require('express');
const router = express.Router();
const ProjetoController = require('../controllers/ProjetoController');
const { validateCreate, validateUpdate } = require('../validators/ProjetoValidator');
const validateId = require('../validators/IDValidator');

router.post('/', validateCreate, ProjetoController.create);
router.get('/', ProjetoController.list);
router.get('/:id', validateId, ProjetoController.getById);
router.put('/:id', validateId, validateUpdate, ProjetoController.update);
router.delete('/:id', validateId, ProjetoController.remove);

module.exports = router;
