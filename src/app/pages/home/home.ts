import { Component, inject } from '@angular/core';
import { Product } from '../../shared/services/product';
import { Burger } from '../../shared/interfaces/burger.interface';
import { ListBurgers } from '../../components/list-burgers/list-burgers';
import { ListDrinks } from '../../components/list-drinks/list-drinks';
import { ProductInCard } from '../../shared/interfaces/productInCart.interface';
import { ListBurgersCards } from '../../components/list-burgers-cards/list-burgers-cards';

@Component({
  selector: 'app-home',
  imports: [ListBurgers, ListDrinks, ListBurgersCards],
  styleUrl: './home.scss',
  templateUrl: './home.html'
  //template: '<app-list-burgers [burgers]="listBurgers" (burgerCardEvent)="burgerCardChange($event)"></app-list-burgers><app-list-drinks [drinks]="listDrinks"></app-list-drinks>',
})
export class Home {
  readonly #ProductService = inject(Product);
  listBurgers = this.#ProductService.findAllBurgers();
  listDrinks = this.#ProductService.findAllDrinks();


  defoultBurger = this.#ProductService.defoultBurger;
  defoultDrink = this.#ProductService.defoultDrink;

  /*
  underlineChange({ item, value }: ItemUnderlineChange) {
    this.#ProductService.updateUnderline({ item, value });
  }

  #isValidColor(color: string): boolean {
    const optionOfStyle = new Option().style;
    optionOfStyle.color = color;
    return optionOfStyle.color !== '';
  }
  */

  newBurgerCardEvent(burgerCard: ProductInCard){
    console.log("Añadiendo una carta burger");
  }

  addBurgerChange(burger: Burger){
    console.log("Añadiendo burger");
    // Esto no es poeque es para añadir a uno en el main
    /*
    this.#ProductService.createBurger(burger.id, X);
    this.list = this.#ProductService.findAll();
    */
  }
}
