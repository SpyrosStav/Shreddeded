import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { z } from "zod";
import { paginationQuerySchema } from "../../utils/pagination.schema.js";

extendZodWithOpenApi(z);

export const foodParamsSchema = z.object({
    id: z.uuid().describe("Food id"),
});

export const foodSchema = z.object({
    id: z.uuid(),
    name: z.string().trim().min(1).max(100),
    calories: z.number().int().min(0).nullable(),
    protein: z.number().min(0).max(100).nullable(),
    carbs: z.number().min(0).max(100).nullable(),
    fat: z.number().min(0).max(100).nullable(),
    fiber: z.number().min(0).max(100).nullable(),
    userId: z.uuid().nullable(),
});

export const foodCreateSchema = foodSchema.omit({ id: true, userId: true })
    .partial({
        calories: true,
        protein: true,
        carbs: true,
        fat: true,
        fiber: true
    });

export const foodUpdateSchema = foodCreateSchema.partial();

export const foodQuerySchema = paginationQuerySchema.extend({
    userId: z.uuid().optional(),
    name: z.string().optional(),
    sortBy: z.enum(["name", "calories", "protein", "carbs", "fat", "fiber"]).optional(),
});

export type FoodParams = z.infer<typeof foodParamsSchema>;
export type FoodCreate = z.infer<typeof foodCreateSchema>;
export type FoodUpdate = z.infer<typeof foodUpdateSchema>;
export type FoodQuery = z.infer<typeof foodQuerySchema>;
export type FoodResponse = z.infer<typeof foodSchema>;