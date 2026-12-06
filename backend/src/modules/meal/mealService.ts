import type { Transaction } from "sequelize";
import sequelize from "../../config/db.js";
import { NotFoundError } from "../../errors/NotFoundError.js";
import { assertCanRead, assertCanWrite } from "../../policies/ownership.js";
import type { PaginatedResult, QueryOptions } from "../../types/shared.types.js";
import type { SessionUser } from "../auth/auth.types.js";
import * as foodService from "../food/foodService.js";
import type { MealAttributes, MealCriteria, MealItemCreateData, MealWithItems } from "./meal.types.js";
import type { MealCreate, MealItemInput, MealUpdate } from "./meal.validation.js";
import * as mealItemRepository from "./mealItemRepository.js";
import * as mealRepository from "./mealRepository.js";

const FOOD_REFERENCE_QUANTITY = 100;

const round2 = (n: number) => Math.round(n * 100) / 100;

const buildItemRows = async (items: MealItemInput[], user: SessionUser, t: Transaction): Promise<Omit<MealItemCreateData, "mealId">[]> => {
    const foods = await foodService.findAccessibleByIds(items.map(i => i.foodId), user, t);
    const foodById = new Map(foods.map(f => [f.id, f]));

    return items.map((item) => {
        const food = foodById.get(item.foodId);
        if (!food) throw new NotFoundError(`Food ${item.foodId} not found`);

        const factor = item.quantity / FOOD_REFERENCE_QUANTITY;
        const scale = (value: number | null) => value === null ? null : round2(value * factor);

        return {
            foodId: food.id,
            quantity: item.quantity,
            quantityUnit: null,
            calories: scale(food.calories),
            protein: scale(food.protein),
            carbs: scale(food.carbs),
            fat: scale(food.fat),
            fiber: scale(food.fiber),
        };
    });
};

export const findById = async (id: string, user: SessionUser): Promise<MealWithItems> => {
    const meal = assertCanRead(await mealRepository.findById(id), user);
    return { ...meal.toJSON(), items: (meal.items ?? []).map(i => i.toJSON()) };
}

export const findByCriteria = async (criteria: MealCriteria, options: QueryOptions, user: SessionUser): Promise<PaginatedResult<MealAttributes>> => {
    const { rows, count } = await mealRepository.findByCriteria(criteria, options, user);
    return { rows: rows.map(m => m.toJSON()), count };
};

export const create = async (data: MealCreate, user: SessionUser): Promise<MealWithItems> => {
    return sequelize.transaction(async (t) => {
        const { items, ...mealFields } = data;

        const itemRows = await buildItemRows(items, user, t);

        const meal = await mealRepository.create({ ...mealFields, userId: user.id }, t);
        const createdItems = await mealItemRepository.bulkCreate(
            itemRows.map(row => ({ ...row, mealId: meal.id })), t
        );

        return { ...meal.toJSON(), items: createdItems.map(i => i.toJSON()) };
    });
};

export const update = async (id: string, data: MealUpdate, user: SessionUser): Promise<MealWithItems> =>
    sequelize.transaction(async (t) => {
        const meal = assertCanWrite(await mealRepository.findById(id, t), user);
        const { items, ...mealFields } = data;

        await mealRepository.update(meal, mealFields, t);

        if (!items) {
            return { ...meal.toJSON(), items: (meal.items ?? []).map(i => i.toJSON()) };
        }

        const itemRows = await buildItemRows(items, user, t);
        await mealItemRepository.removeByMealId(meal.id, t);
        const newItems = await mealItemRepository.bulkCreate(
            itemRows.map(row => ({ ...row, mealId: meal.id })), t
        );

        return { ...meal.toJSON(), items: newItems.map(i => i.toJSON()) };
    });

export const remove = async (id: string, user: SessionUser) => {
    const meal = assertCanWrite(await mealRepository.findById(id), user);
    await mealRepository.remove(meal);
};