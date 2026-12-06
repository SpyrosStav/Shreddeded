import type { Transaction } from "sequelize";
import MealItem from "./MealItem.js";
import type { MealItemCreateData } from "./meal.types.js";

export const findByMealId = async (mealId: string, t?: Transaction): Promise<MealItem[]> => {
    return MealItem.findAll({ where: { mealId }, transaction: t });
};

export const bulkCreate = async (rows: MealItemCreateData[], t?: Transaction): Promise<MealItem[]> => {
    return MealItem.bulkCreate(rows, { transaction: t });
};

export const removeByMealId = async (mealId: string, t?: Transaction): Promise<void> => {
    await MealItem.destroy({ where: { mealId }, transaction: t });
};