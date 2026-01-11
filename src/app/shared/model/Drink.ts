import { Product } from "./Product";
import type { Drink as IDrink } from "../interfaces/drink.interface";
import type { VAT } from "../enums/Vat";

export class Drink extends Product implements IDrink {
  sugar: boolean;

  constructor(
    id: string,
    name: string,
    price: number,
    VAT: VAT,
    image: string,
    sugar: boolean
  ) {
    super(id, name, price, VAT, image);
    this.sugar = sugar;
  }
}

