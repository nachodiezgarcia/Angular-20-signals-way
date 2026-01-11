import { Component, input, output } from '@angular/core';
import { ItemBurgers } from '../item-burgers/item-burgers';
import { Burger } from '../../shared/interfaces/burger.interface';
import { ProductInCard } from '../../shared/interfaces/productInCart.interface';

@Component({
  selector: 'app-list-burgers',
  imports: [ItemBurgers],
  templateUrl: './list-burgers.html',
  styleUrl: './list-burgers.scss',
})
export class ListBurgers {
  burgers = input.required<Burger[]>();

  newBurgerCardChange = output<ProductInCard>();

  newBurgerCardEvent(event: ProductInCard): void {
    this.newBurgerCardChange.emit(event);
  }
}
