import { configDotenv } from "dotenv";

configDotenv();

export function handleError(err, req, res, next) {

    const statusCode = err.statusCode || 500;

    return res.status(statusCode).json({
        success: false,
        message: err.message || "Internal Server Error",
        stack:
            process.env.NODE_ENV === "DEVELOPMENT"
                ? err.stack
                : null,
    });
}