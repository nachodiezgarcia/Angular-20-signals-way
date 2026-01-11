import { Component, input } from '@angular/core';
import { Drink } from '../../shared/interfaces/drink.interface';

@Component({
  selector: 'app-item-drinks',
  imports: [],
  templateUrl: './item-drinks.html',
  styleUrl: './item-drinks.scss',
})
export class ItemDrinks {
  drink = input.required<Drink>();
}
