import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { z } from "zod";
import { Role } from "../../enums/roles.js";
import { Sex } from "../../enums/sexes.js";
import { paginationQuerySchema } from "../../utils/pagination.schema.js";

extendZodWithOpenApi(z);

//Request Schemas
export const userParamsSchema = z.object({
    id: z.uuid().describe("User id")
});

export const createUserRequestSchema = z.object({
    email: z.email("Invalid email address").max(100).toLowerCase(),
    username: z.string()
        .trim()
        .regex(/^[a-zA-Z0-9_.-]+$/)
        .min(3, "Username must be at least 3 characters")
        .max(50, "Username cannot exceed 50 characters"),
    password: z.string()
        .trim()
        .min(8, "Password must be at least 8 characters")
        .refine(p => Buffer.byteLength(p, "utf8") <= 72, "Password is too long"),
    firstName: z.string().max(100).optional(),
    lastName: z.string().max(100).optional(),
    dateOfBirth: z.iso.date().optional(),
    sex: z.enum(Sex).optional(),
    height: z.int().min(50).max(272).optional()
});

export const updateUserRequestSchema = createUserRequestSchema.partial().omit({ password: true });

export const userQuerySchema = paginationQuerySchema.extend({
    id: z.uuid().optional().describe("Filter by user id"),
    username: z.string().optional().describe("Filter by username"),
    email: z.string().optional().describe("Filter by email"),
    sortBy: z.enum(["username", "email", "firstName", "lastName"]).optional(),
});



//Response Schemas
export const userResponseSchema = z.object({
    id: z.string(),
    email: z.email(),
    username: z.string(),
    role: z.enum(Role),
    firstName: z.string().nullable(),
    lastName: z.string().nullable(),
    dateOfBirth: z.date().nullable(),
    sex: z.enum(Sex).nullable(),
    height: z.int().nullable()
});

//Inferred types
export type UserParams = z.infer<typeof userParamsSchema>;
export type UserCreate = z.infer<typeof createUserRequestSchema>;
export type UserUpdate = z.infer<typeof updateUserRequestSchema>;
export type UserResponse = z.infer<typeof userResponseSchema>;
export type UserQuery = z.infer<typeof userQuerySchema>;