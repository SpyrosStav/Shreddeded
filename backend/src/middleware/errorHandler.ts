import type { ErrorRequestHandler, NextFunction, Request, Response } from "express";
import { DatabaseError, ForeignKeyConstraintError, UniqueConstraintError, ValidationError } from "sequelize";
import { AppError } from "../errors/AppError.js";

// Postgres errors caused by bad client input: invalid text/uuid, numeric overflow,
// string too long, not-null violation, bad datetime
const CLIENT_DATA_ERRORS = new Set(["22P02", "22003", "22001", "23502", "22007", "22008"]);

export const errorHandler: ErrorRequestHandler = (err, req: Request, res: Response, next: NextFunction) => {
    console.error(err);

    if (err?.type === "entity.parse.failed") {
        return res.status(400).json({
            message: "Malformed JSON",
        });
    }

    if (err instanceof UniqueConstraintError) {
        return res.status(409).json({ message: "Resource already exists" });
    }

    if (err instanceof ValidationError) {
        return res.status(400).json({
            message: "Validation failed",
            errors: err.errors.map(e => e.message),
        });
    }

    if (err instanceof ForeignKeyConstraintError) {
        return res.status(400).json({ message: "Invalid reference" });
    }

    if (err instanceof DatabaseError) {
        const code = (err.parent as { code?: string }).code;
        if (code && CLIENT_DATA_ERRORS.has(code)) {
            return res.status(400).json({ message: "Invalid data" });
        }
    }

    if (err instanceof AppError) {
        return res.status(err.status).json({
            message: err.message,
        });
    }

    return res.status(500).json({
        message: "Internal server error",
    });
};
