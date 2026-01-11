import type { MenuSize } from "../enums/MenuSize";
import type { Product } from "./Product";

export class ProductInCard {
  product: Product;
  size: MenuSize;
  quantity: number;

  constructor(product: Product, size: MenuSize, quantity: number) {
    this.product = product;
    this.size = size;
    this.quantity = quantity;
  }
}
