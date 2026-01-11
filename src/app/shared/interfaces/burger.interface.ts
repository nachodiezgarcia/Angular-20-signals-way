import { Product } from "./product.interface";
import { Ingredient } from "./ingredient.interface";


export interface Burger extends Product {
  ingredients: Ingredient[];
  gluten: boolean;
  vegetarian: boolean;
}