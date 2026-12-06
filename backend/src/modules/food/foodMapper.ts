import type Food from "./Food.js";
import type { FoodAttributes } from "./food.types.js";

export const toFoodAttributes = (food: Food): FoodAttributes => ({
    id: food.id,
    name: food.name,
    calories: food.calories,
    protein: food.protein,
    carbs: food.carbs,
    fat: food.fat,
    fiber: food.fiber,
    userId: food.userId,
    createdAt: food.createdAt,
    updatedAt: food.updatedAt,
});