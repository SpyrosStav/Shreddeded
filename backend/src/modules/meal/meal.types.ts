import type { MealCreate, MealQuery, MealUpdate } from "./meal.validation.js";

export type MealItemAttributes = {
    id: string;
    mealId: string;
    foodId: string;
    quantity: number | null;
    quantityUnit: string | null;
    calories: number | null;
    protein: number | null;
    carbs: number | null;
    fat: number | null;
    fiber: number | null;
    createdAt: Date;
    updatedAt: Date;
}

export type MealItemCreateData = Omit<MealItemAttributes, "id" | "createdAt" | "updatedAt">;

export type MealAttributes = {
    id: string;
    mealDate: Date | null;
    mealType: string | null;
    userId: string;
    createdAt: Date;
    updatedAt: Date;
};

export type MealWithItems = MealAttributes & {
    items: MealItemAttributes[];
};

export type MealCriteria = Pick<MealQuery, "mealType" | "userId"> & { mealDateFrom?: Date; mealDateTo?: Date };
export type MealCreateData = Omit<MealCreate, "items"> & { userId: string };
export type MealUpdateData = Omit<MealUpdate, "items">;