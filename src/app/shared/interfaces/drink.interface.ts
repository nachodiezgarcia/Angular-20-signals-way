import { Product } from "./product.interface";

export interface Drink extends Product {
  sugar: boolean;
}
