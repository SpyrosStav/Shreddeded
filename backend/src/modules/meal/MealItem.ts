import { DataTypes, Model, type CreationOptional, type InferAttributes, type InferCreationAttributes } from "sequelize";
import sequelize from "../../config/db.js";

class MealItem extends Model<
    InferAttributes<MealItem>,
    InferCreationAttributes<MealItem>
> {
    declare id: CreationOptional<string>;
    declare mealId: string;
    declare foodId: string;
    declare quantity: number | null;
    declare quantityUnit: string | null;
    declare calories: number | null;
    declare protein: number | null;
    declare carbs: number | null;
    declare fat: number | null;
    declare fiber: number | null;
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
}

MealItem.init(
    {
        id: {
            type: DataTypes.UUID,
            primaryKey: true,
            defaultValue: DataTypes.UUIDV4,
        },
        mealId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        foodId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        quantity: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        quantityUnit: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        calories: {
            type: DataTypes.DOUBLE,
            allowNull: true,
        },
        protein: {
            type: DataTypes.DOUBLE,
            allowNull: true,
        },
        carbs: {
            type: DataTypes.DOUBLE,
            allowNull: true,
        },
        fat: {
            type: DataTypes.DOUBLE,
            allowNull: true,
        },
        fiber: {
            type: DataTypes.DOUBLE,
            allowNull: true,
        },
        createdAt: {
            type: DataTypes.DATE,
            allowNull: true,
        },
        updatedAt: {
            type: DataTypes.DATE,
            allowNull: true,
        }
    },
    {
        sequelize,
        tableName: "meal_item",
        underscored: true
    }
);

export default MealItem;