import { Component, input } from '@angular/core';
import { Drink } from '../../shared/interfaces/drink.interface';
import { ItemDrinks } from '../item-drinks/item-drinks';

@Component({
  selector: 'app-list-drinks',
  imports: [ItemDrinks],
  templateUrl: './list-drinks.html',
  styleUrl: './list-drinks.scss',
})
export class ListDrinks {
  drinks = input.required<Drink[]>();
}
