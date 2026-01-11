import { Product } from './product.interface';
import { Size } from '../enums/size';

export interface ProductInCard {
  product: Product;
  size: Size;
  quantity: number;
}
