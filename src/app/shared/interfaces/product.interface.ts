import type { VAT } from "../enums/Vat";

export interface Product {
  id: string;
  name: string;
  price: number;
  VAT: VAT;
  image: string;
}