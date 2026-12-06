import type Meal from "./Meal.js";
import type { MealAttributes, MealItemAttributes } from "./meal.types.js";
import type MealItem from "./MealItem.js";

export const toMealAttributes = (meal: Meal): MealAttributes => ({
    id: meal.id,
    mealDate: meal.mealDate,
    mealType: meal.mealType,
    userId: meal.userId,
    createdAt: meal.createdAt,
    updatedAt: meal.updatedAt,
});

export const toMealItemAttributes = (mealItem: MealItem): MealItemAttributes => ({
    id: mealItem.id,
    mealId: mealItem.mealId,
    foodId: mealItem.foodId,
    quantity: mealItem.quantity,
    quantityUnit: mealItem.quantityUnit,
    calories: mealItem.calories,
    protein: mealItem.protein,
    carbs: mealItem.carbs,
    fat: mealItem.fat,
    fiber: mealItem.fiber,
    createdAt: mealItem.createdAt,
    updatedAt: mealItem.updatedAt,
});