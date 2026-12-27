const model = require('../models/movies.model');

function sendNotFound(res) {
  res.status(404).json({ error: { status: 404, message: 'Movie not found' } });
}

function sendMovie(res, movie) {
  if (!movie) return sendNotFound(res);
  res.json({ data: movie });
}

async function getAll(req, res) {
  const movies = await model.findAll(req.query);
  res.json({ count: movies.length, data: movies });
}

async function getById(req, res) {
  sendMovie(res, await model.findById(req.params.id));
}

async function create(req, res) {
  const movie = await model.create(req.body);
  res.status(201).set('Location', `/api/movies/${movie.id}`).json({ data: movie });
}

async function replace(req, res) {
  sendMovie(res, await model.replace(req.params.id, req.body));
}

async function update(req, res) {
  sendMovie(res, await model.update(req.params.id, req.body));
}

async function remove(req, res) {
  const removed = await model.remove(req.params.id);
  if (!removed) return sendNotFound(res);
  res.status(204).end();
}

module.exports = { getAll, getById, create, replace, update, remove };
