const config = require("../config");

const errorHandler = (err, req, res, next) => {
    if (res.headersSent) return next(err);

    let statusCode = err.statusCode || err.status || 500;
    let message = err.message || "Internal Server Error";
    let details = err.details;

    // Prisma known errors
    if (err.code === "P2002") {
        statusCode = 409;
        message = "A record with this value already exists";
    } else if (err.code === "P2025") {
        statusCode = 404;
        message = "Record not found";
    } else if (err.code === "P2003") {
        statusCode = 409;
        message = "Operation blocked by related records";
    } else if (err.type === "entity.parse.failed") {
        statusCode = 400;
        message = "Invalid JSON body";
    }

    if (statusCode >= 500) {
        console.error(err.stack || err);
        if (config.isProd || !err.expose) message = "Internal Server Error";
    }

    res.status(statusCode).json({
        status: "error",
        statusCode,
        message,
        ...(details && { details }),
        ...(!config.isProd && statusCode >= 500 && { stack: err.stack }),
    });
};

module.exports = errorHandler;
