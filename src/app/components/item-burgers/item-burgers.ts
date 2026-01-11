import { Component, input, output, signal } from '@angular/core';
import { Burger } from '../../shared/interfaces/burger.interface';
import { ProductInCard } from '../../shared/interfaces/productInCart.interface';
import { Size } from '../../shared/enums/size';

@Component({
  selector: 'app-item-burgers',
  imports: [],
  templateUrl: './item-burgers.html',
  styleUrl: './item-burgers.scss',
})
export class ItemBurgers {
  burger = input.required<Burger>();

  newBurgerCardChange = output<ProductInCard>();

  selectedSize = signal<Size>(Size.NORMAL);
  Size = Size;

  ingredientFormated = (): string => {
    return this.burger()
      .ingredients?.map((ingredient) => ingredient.name)
      .join(', ');
  };

  newBurgerCardEvent(): void {
    const card: ProductInCard = {
      product: this.burger(),
      size: this.selectedSize(),
      quantity: 1,
    };

    this.newBurgerCardChange.emit(card);
  }
}
