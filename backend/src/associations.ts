import Food from "./modules/food/Food.js";
import Meal from "./modules/meal/Meal.js";
import MealItem from "./modules/meal/MealItem.js";
import User from "./modules/user/User.js";

// User
User.hasMany(Food, { foreignKey: "userId", as: "foods", });
User.hasMany(Meal, { foreignKey: "userId", as: "meals", });

// Food
Food.belongsTo(User, { foreignKey: "userId", as: "user", });
Food.hasMany(MealItem, { foreignKey: { name: "foodId", allowNull: false }, as: "mealItems", onDelete: "NO ACTION" });

// Meal
Meal.belongsTo(User, { foreignKey: "userId", as: "user", });
Meal.hasMany(MealItem, { foreignKey: { name: "mealId", allowNull: false }, as: "items", onDelete: "CASCADE", hooks: true, });

// Meal Item
MealItem.belongsTo(Meal, { foreignKey: "mealId", as: "meal" });
MealItem.belongsTo(Food, { foreignKey: { name: "foodId", allowNull: false }, as: "food" });