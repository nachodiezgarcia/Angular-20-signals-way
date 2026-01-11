import type { Product as IProduct } from "../interfaces/product.interface";
import type { VAT } from "../enums/Vat";

export abstract class Product implements IProduct {
  id: string;
  name: string;
  price: number;
  VAT: VAT;
  image: string;

  constructor(
    id: string,
    name: string,
    price: number,
    VAT: VAT,
    image: string
  ) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.VAT = VAT;
    this.image = image;
  }
}
