const crypto = require('crypto');
const fs = require('fs/promises');
const path = require('path');

const DATA_FILE = path.join(__dirname, '..', '..', 'data', 'movies.json');
const MIN_YEAR = 1888;

const isNonEmptyString = (value) => typeof value === 'string' && value.trim() !== '';

const rules = {
  title: {
    required: true,
    isValid: isNonEmptyString,
    message: 'title must be a non-empty string',
  },
  genre: {
    required: true,
    isValid: isNonEmptyString,
    message: 'genre must be a non-empty string',
  },
  year: {
    required: false,
    isValid: (value) =>
      Number.isInteger(value) && value >= MIN_YEAR && value <= new Date().getFullYear(),
    message: `year must be an integer from ${MIN_YEAR} to the current year`,
  },
  rating: {
    required: false,
    isValid: (value) => typeof value === 'number' && value >= 0 && value <= 10,
    message: 'rating must be a number from 0 to 10',
  },
};

function validate(body, partial) {
  const problems = [];

  for (const [field, { required, isValid, message }] of Object.entries(rules)) {
    if (body[field] === undefined) {
      if (required && !partial) problems.push(`${field} is required`);
    } else if (!isValid(body[field])) {
      problems.push(message);
    }
  }

  return problems;
}

function pickFields(body) {
  const fields = Object.keys(rules).filter((field) => body[field] !== undefined);
  return Object.fromEntries(fields.map((field) => [field, body[field]]));
}

async function writeAll(movies) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(movies, null, 2));
}

async function readAll() {
  try {
    return JSON.parse(await fs.readFile(DATA_FILE, 'utf8'));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    await writeAll([]);
    return [];
  }
}

async function findAll(query) {
  const movies = await readAll();
  const [genre] = [query.genre].flat();
  if (genre === undefined) return movies;
  return movies.filter((movie) => movie.genre.toLowerCase() === genre.toLowerCase());
}

async function findById(id) {
  const movies = await readAll();
  return movies.find((movie) => movie.id === id);
}

async function create(body) {
  const movies = await readAll();
  const now = new Date().toISOString();
  const movie = { id: crypto.randomUUID(), ...pickFields(body), createdAt: now, updatedAt: now };
  movies.push(movie);
  await writeAll(movies);
  return movie;
}

async function save(id, buildMovie) {
  const movies = await readAll();
  const index = movies.findIndex((movie) => movie.id === id);
  if (index === -1) return null;
  movies[index] = { ...buildMovie(movies[index]), updatedAt: new Date().toISOString() };
  await writeAll(movies);
  return movies[index];
}

function replace(id, body) {
  return save(id, ({ createdAt }) => ({ id, ...pickFields(body), createdAt }));
}

function update(id, body) {
  return save(id, (movie) => ({ ...movie, ...pickFields(body) }));
}

async function remove(id) {
  const movies = await readAll();
  const remaining = movies.filter((movie) => movie.id !== id);
  if (remaining.length === movies.length) return false;
  await writeAll(remaining);
  return true;
}

module.exports = { validate, findAll, findById, create, replace, update, remove };
