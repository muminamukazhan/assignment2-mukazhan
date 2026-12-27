const info = {
  fullName: 'Mumina Mukazhan',
  group: 'SE-2530',
  variant: 2,
  resource: 'movies',
  endpoints: [
    'GET /',
    'GET /api/movies',
    'GET /api/movies/:id',
    'POST /api/movies',
    'PUT /api/movies/:id',
    'PATCH /api/movies/:id',
    'DELETE /api/movies/:id',
  ],
};

function getInfo(req, res) {
  res.json(info);
}

module.exports = { getInfo };
