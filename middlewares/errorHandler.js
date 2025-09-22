module.exports = (err, req, res, next) => {
  console.error(err);
  if (res.headersSent) return next(err);

  if (err.name === 'ValidationError') {
    const errors = Object.keys(err.errors).map(k => ({ field: k, message: err.errors[k].message }));
    return res.status(400).json({ success: false, errors });
  }

  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
};