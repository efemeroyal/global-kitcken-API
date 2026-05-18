/**
 * Wraps an async route handler so errors are forwarded to the global
 * error handler via next() instead of requiring try/catch in every controller.
 *
 * @param {Function} fn - async controller function
 * @returns {Function}
 */
const asyncWrapper = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

module.exports = asyncWrapper;
