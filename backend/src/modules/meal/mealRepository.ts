import { Op, Transaction } from "sequelize";
import { NotFoundError } from "../../errors/NotFoundError.js";
import type { PaginatedResult, QueryOptions } from "../../types/shared.types.js";
import { compact } from "../../utils/compact.js";
import type { SessionUser } from "../auth/auth.types.js";
import Meal from "./Meal.js";
import type { MealCreateData, MealCriteria, MealUpdateData } from "./meal.types.js";
import MealItem from "./MealItem.js";

export const findById = async (id: string, t?: Transaction): Promise<Meal> => {
    const meal = await Meal.findByPk(id, {
        include: [{ model: MealItem, as: "items" }],
        transaction: t,
    });

    if (!meal) throw new NotFoundError("Meal not found");

    return meal;
};

export const findByCriteria = async (criteria: MealCriteria, options: QueryOptions, user: SessionUser): Promise<PaginatedResult<Meal>> => {

    const dateRange = compact({
        [Op.gte]: criteria.mealDateFrom,
        [Op.lte]: criteria.mealDateTo,
    });

    const where = compact({
        userId: criteria.userId ? { [Op.in]: criteria.userId } : undefined,
        mealType: criteria.mealType ? { [Op.in]: criteria.mealType } : undefined,
        mealDate: Object.keys(dateRange).length ? dateRange : undefined,
    });

    const { rows, count } = await Meal.findAndCountAll({
        where,
        order: options.order || [["meal_date", "ASC"]],
        limit: options.limit,
        offset: options.offset,
    });

    return { rows, count };
};

export const create = async (mealData: MealCreateData & { userId: string }, t?: Transaction): Promise<Meal> => {
    return await Meal.create(mealData, { transaction: t });
};

export const update = async (meal: Meal, data: MealUpdateData, t?: Transaction): Promise<Meal> => {
    return meal.update(data, { transaction: t });
};

export const remove = async (meal: Meal, t?: Transaction): Promise<void> => {
    await meal.destroy({ transaction: t });
};