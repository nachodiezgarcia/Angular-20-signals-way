import { Burger as IBurger } from "../interfaces/burger.interface"
import { VAT } from "../enums/Vat";
import { Product } from "./Product";
import { Ingredient } from "../interfaces/ingredient.interface";

export class Burger extends Product implements IBurger {
  ingredients: Ingredient[];
  gluten: boolean;
  vegetarian: boolean;

  constructor(
    id: string,
    name: string,
    price: number,
    VAT: VAT,
    image: string,
    ingredients: Ingredient[],
    gluten: boolean,
    vegetarian: boolean
  ) {
    super(id, name, price, VAT, image);
    this.ingredients = ingredients;
    this.gluten = gluten;
    this.vegetarian = vegetarian;
  }
}