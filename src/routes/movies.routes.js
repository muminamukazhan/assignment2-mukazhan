const express = require('express');
const controller = require('../controllers/movies.controller');
const model = require('../models/movies.model');
const validate = require('../middleware/validate');
const methodNotAllowed = require('../middleware/methodNotAllowed');

const router = express.Router();

router.route('/')
  .get(controller.getAll)
  .post(validate(model.validate), controller.create)
  .all(methodNotAllowed('GET, POST'));

router.route('/:id')
  .get(controller.getById)
  .put(validate(model.validate), controller.replace)
  .patch(validate(model.validate, { partial: true }), controller.update)
  .delete(controller.remove)
  .all(methodNotAllowed('GET, PUT, PATCH, DELETE'));

module.exports = router;
