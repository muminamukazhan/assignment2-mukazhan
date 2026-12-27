function sendBadRequest(res, message, details) {
  res.status(400).json({ error: { status: 400, message, details } });
}

function validate(check, { partial = false } = {}) {
  return (req, res, next) => {
    const { body } = req;

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return sendBadRequest(res, 'Body must be a JSON object');
    }

    const details = check(body, partial);
    if (details.length > 0) return sendBadRequest(res, 'Validation failed', details);

    next();
  };
}

module.exports = validate;
