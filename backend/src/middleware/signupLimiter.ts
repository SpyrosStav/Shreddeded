import rateLimit from "express-rate-limit";

export const signupLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: 5,
    message: { message: "Too many accounts created, please try again later" },
    standardHeaders: true,
    legacyHeaders: false,
});