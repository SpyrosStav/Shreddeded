import type { SessionUser } from "../modules/auth/auth.types.js";

declare global {
    namespace Express {
        interface Request {
            context: {
                requestId: string;
                user?: SessionUser
            };
            validated?: {
                body?: unknown;
                params?: unknown;
                query?: unknown;
            };
        }
    }
}

export { };