import type { Transaction } from "sequelize";
import { assertCanRead, assertCanWrite, canRead } from "../../policies/ownership.js";
import type { PaginatedResult, QueryOptions } from "../../types/shared.types.js";
import type { SessionUser } from "../auth/auth.types.js";
import type { FoodAttributes, FoodCriteria } from "./food.types.js";
import type { FoodCreate, FoodUpdate } from "./food.validation.js";
import { toFoodAttributes } from "./foodMapper.js";
import * as foodRepository from "./foodRepository.js";

export const findById = async (id: string, user: SessionUser): Promise<FoodAttributes> => {
    const food = await foodRepository.findById(id);
    return toFoodAttributes(assertCanRead(food, user, { allowShared: true }));
}

export const findAccessibleByIds = async (ids: string[], user: SessionUser, t?: Transaction): Promise<FoodAttributes[]> => {
    const foods = await foodRepository.findByIds(ids, t);
    return foods
        .filter(food => canRead(food, user, { allowShared: true }))
        .map(toFoodAttributes);
};

export const findByCriteria = async (criteria: FoodCriteria, options: QueryOptions, user: SessionUser): Promise<PaginatedResult<FoodAttributes>> => {
    const { rows, count } = await foodRepository.findByCriteria(criteria, options, user);
    return { rows: rows.map(toFoodAttributes), count };
};

export const create = async (data: FoodCreate, user: SessionUser): Promise<FoodAttributes> => {
    return toFoodAttributes(await foodRepository.create({ ...data, userId: user.id }));
};

export const update = async (id: string, data: FoodUpdate, user: SessionUser): Promise<FoodAttributes> => {
    const food = assertCanWrite(await foodRepository.findById(id), user);
    return toFoodAttributes(await foodRepository.update(food, data));
};

export const remove = async (id: string, user: SessionUser) => {
    const food = assertCanWrite(await foodRepository.findById(id), user);
    await foodRepository.remove(food);
};