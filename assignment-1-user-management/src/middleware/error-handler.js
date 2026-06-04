const errorHandler = (error, req, res, next) => {
  let statusCode = error.statusCode || 500;
  let message = error.message || 'Internal server error';
  const details = {};

  if (error.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid id format';
  }

  if (error.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation failed';
    Object.keys(error.errors).forEach((field) => {
      details[field] = error.errors[field].message;
    });
  }

  if (error.code === 11000) {
    statusCode = 409;
    message = 'Email already exists';
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(Object.keys(details).length && { details })
  });
};

module.exports = errorHandler;
