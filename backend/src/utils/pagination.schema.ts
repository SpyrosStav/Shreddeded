import z from "zod";

export const paginationQuerySchema = z.object({
    limit: z.coerce.number().int().positive().max(100).default(20),
    offset: z.coerce.number().int().nonnegative().default(0),
    sortDirection: z.enum(["ASC", "DESC"]).default("ASC"),
});