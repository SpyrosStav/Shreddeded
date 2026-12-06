import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { z } from "zod";
import { paginationQuerySchema } from "../../utils/pagination.schema.js";

extendZodWithOpenApi(z);

const stringOrArray = (schema: z.ZodType<string>) =>
    z.union([schema, z.array(schema)])
        .transform((val) => Array.isArray(val) ? val : [val]);

export const mealParamsSchema = z.object({
    id: z.uuid().describe("Meal id"),
});

export const mealSchema = z.object({
    id: z.uuid(),
    mealDate: z.coerce.date().nullable(),
    mealType: z.string().max(20).nullable(),
    userId: z.uuid(),
});

export const mealItemInputSchema = z.object({
    foodId: z.uuid(),
    quantity: z.int().positive().max(5000),
    quantityUnit: z.string().max(20).nullable()
});

export const mealCreateSchema = mealSchema.omit({ id: true, userId: true })
    .partial({
        mealDate: true,
        mealType: true
    })
    .extend({
        items: z.array(mealItemInputSchema).min(1, "A meal must have at least one item"),
    });

export const mealUpdateSchema = mealCreateSchema.partial();

export const mealQuerySchema = paginationQuerySchema.extend({
    mealType: stringOrArray(z.string()).optional().describe("Filter by meal type(s)"),
    userId: stringOrArray(z.uuid()).optional().describe("Filter by user id(s)"),
    mealDateFrom: z.coerce.date().optional().describe("Filter meals on/after this date"),
    mealDateTo: z.coerce.date().optional().describe("Filter meals on/before this date"),
    sortBy: z.enum(["mealDate", "mealType"]).optional(),
}).refine(
    (data) => !data.mealDateFrom || !data.mealDateTo || data.mealDateFrom <= data.mealDateTo,
    { message: "mealDateFrom must be before or equal to mealDateTo", path: ["mealDateFrom"] }
);

export type MealParams = z.infer<typeof mealParamsSchema>;
export type MealItemInput = z.infer<typeof mealItemInputSchema>;
export type MealCreate = z.infer<typeof mealCreateSchema>;
export type MealUpdate = z.infer<typeof mealUpdateSchema>;
export type MealQuery = z.infer<typeof mealQuerySchema>;
export type MealResponse = z.infer<typeof mealSchema>;