import { Injectable } from '@angular/core';
import { Burger } from '../interfaces/burger.interface';
import { Drink } from '../interfaces/drink.interface';
import { MenuSize } from '../enums/MenuSize';
import { ProductInCard } from '../model/productInCard.model';
import { ProductInCard as ProductCard } from '../interfaces/productInCart.interface';
import { Burger as BurgerObj } from '../model/Burger';

@Injectable({
  providedIn: 'root',
})
export class Product {
  products = {
    burgers: [
      {
        id: 'B001',
        name: 'Classic Burger',
        price: 3.5,
        VAT: 0.1,
        image: 'images/burger.png',
        ingredients: [
          {
            name: 'Bread',
            gluten: true,
          },
          {
            name: 'Meat',
            gluten: false,
          },
          {
            name: 'Salad',
            gluten: false,
          },
          {
            name: 'Tomato',
            gluten: false,
          },
          {
            name: 'Onion',
            gluten: false,
          },
          {
            name: 'Pickles',
            gluten: false,
          },
        ],
        gluten: true,
        vegetarian: false,
      },
      {
        id: 'B002',
        name: 'Cheese Burger',
        price: 4.5,
        VAT: 0.1,
        image: 'images/cheeseburger.png',
        ingredients: [
          {
            name: 'Bread',
            gluten: true,
          },
          {
            name: 'Meat',
            gluten: false,
          },
          {
            name: 'Cheese',
            gluten: false,
          },
          {
            name: 'Salad',
            gluten: false,
          },
          {
            name: 'Tomato',
            gluten: false,
          },
          {
            name: 'Onion',
            gluten: false,
          },
          {
            name: 'Pickles',
            gluten: false,
          },
        ],
        gluten: true,
        vegetarian: false,
      },
      {
        id: 'B003',
        name: 'Veggie Burger',
        price: 4.5,
        VAT: 0.1,
        image: 'images/veggieburger.png',
        ingredients: [
          {
            name: 'Bread',
            gluten: true,
          },
          {
            name: 'Veggie Meat',
            gluten: false,
          },
          {
            name: 'Salad',
            gluten: false,
          },
          {
            name: 'Tomato',
            gluten: false,
          },
          {
            name: 'Onion',
            gluten: false,
          },
          {
            name: 'Pickles',
            gluten: false,
          },
        ],
        gluten: false,
        vegetarian: true,
      },
      {
        id: 'B004',
        name: 'Gluten Free Burger',
        price: 5.5,
        VAT: 0.1,
        image: 'images/gluttenfreeburger.png',
        ingredients: [
          {
            name: 'Bread',
            gluten: false,
          },
          {
            name: 'Meat',
            gluten: false,
          },
          {
            name: 'Cheese',
            gluten: false,
          },
          {
            name: 'Salad',
            gluten: false,
          },
          {
            name: 'Tomato',
            gluten: false,
          },
          {
            name: 'Onion',
            gluten: false,
          },
          {
            name: 'Pickles',
            gluten: false,
          },
        ],
        gluten: false,
        vegetarian: false,
      },
      {
        id: 'B005',
        name: 'Chicken Burger',
        price: 3.5,
        VAT: 0.1,
        image: 'images/chickenburger.png',
        ingredients: [
          {
            name: 'Bread',
            gluten: true,
          },
          {
            name: 'Chicken',
            gluten: false,
          },
          {
            name: 'Salad',
            gluten: false,
          },
          {
            name: 'Tomato',
            gluten: false,
          },
        ],
        gluten: true,
        vegetarian: false,
      },
    ],
    drinks: [
      {
        id: 'D001',
        name: 'Fanta',
        price: 1.5,
        VAT: 0.21,
        image: 'images/fanta.png',
        sugar: true,
      },
      {
        id: 'D002',
        name: 'Coca Cola',
        price: 1.5,
        VAT: 0.21,
        image: 'images/cocacola.png',
        sugar: true,
      },
      {
        id: 'D003',
        name: 'Coca Cola Zero',
        price: 1.5,
        VAT: 0.21,
        image: 'images/cocacolazero.png',
        sugar: false,
      },
      {
        id: 'D004',
        name: 'Beer',
        price: 2.5,
        VAT: 0.21,
        image: 'images/beer.png',
        sugar: false,
      },
      {
        id: 'D005',
        name: 'Water',
        price: 1.5,
        VAT: 0.21,
        image: 'images/water.png',
        sugar: false,
      },
      {
        id: 'D006',
        name: 'Lemon Juice',
        price: 1.5,
        VAT: 0.21,
        image: 'images/lemonjuice.png',
        sugar: true,
      },
    ],
  };

  defoultBurger = {
    id: 'DB000',
    name: 'Classic Burger',
    price: 3.5,
    VAT: 0.1,
    image: '/images/burger.png',
    ingredients: [
      {
        name: 'Bread',
        gluten: true,
      },
      {
        name: 'Meat',
        gluten: true,
      },
      {
        name: 'Salad',
        gluten: true,
      },
      {
        name: 'Tomato',
        gluten: true,
      },
      {
        name: 'Onion',
        gluten: true,
      },
      {
        name: 'Pickles',
        gluten: true,
      },
    ],
    gluten: true,
    vegetarian: false,
  };

  defoultDrink = {
    id: 'D000',
    name: 'DDrink',
    price: 1.5,
    VAT: 0.21,
    image: 'images/fanta.png',
    sugar: true,
  };

  findAll() {
    return this.products;
  }

  findAllBurgers() {
    return this.products.burgers;
  }

  findAllDrinks() {
    return this.products.drinks;
  }

  setBurgers(burgers: Burger[]): void {
    this.products.burgers = burgers;
  }

  setDrinks(drinks: Drink[]): void {
    this.products.drinks = drinks;
  }

  /*
  createBurger(id: string, size: MenuSize): ProductCard {
    const burger = this.products.burgers.find((burger) => burger?.id === id);
    if (!burger) {
      throw new Error(`La amburgesa con ${id}, no existe`);
    }
    return new ProductInCard(burger, size, 1);
  }

  createDirnk(id: string, size: MenuSize): ProductCard {
    const drink = this.products.drinks.find((dirnk) => dirnk.id === id);
    if (!drink) {
      throw new Error(`La bebida con id "${id}" no existe`);
    }
    return new ProductInCard(drink, size, 1);
  }
  */
}
