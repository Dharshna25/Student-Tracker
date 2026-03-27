// Error handling middleware
const errorHandler = (err, req, res, next) => {
    const status = err.status || 500;
    const message = err.message || 'Internal Server Error';

    console.error(`❌ Error [${status}]:`, message);

    res.status(status).json({
        status: status,
        message: message,
        success: false,
        timestamp: new Date().toISOString()
    });
};

// 404 Not Found handler
const notFoundHandler = (req, res) => {
    res.status(404).json({
        status: 404,
        message: 'Route not found',
        success: false,
        path: req.path
    });
};

// Custom error class
class AppError extends Error {
    constructor(message, status = 500) {
        super(message);
        this.status = status;
        Error.captureStackTrace(this, this.constructor);
    }
}

module.exports = {
    errorHandler,
    notFoundHandler,
    AppError
};
