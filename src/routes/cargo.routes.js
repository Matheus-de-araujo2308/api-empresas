const express = require('express');
const router = express.Router();
const CargoController = require('../controllers/CargoController');
const { validateCreate, validateUpdate } = require('../validators/CargoValidator');
const validateId = require('../validators/IDValidator');

router.post('/', validateCreate, CargoController.create);
router.get('/', CargoController.list);
router.get('/:id', validateId, CargoController.getById);
router.put('/:id', validateId, validateUpdate, CargoController.update);
router.delete('/:id', validateId, CargoController.remove);

module.exports = router;
