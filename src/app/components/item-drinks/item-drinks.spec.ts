import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ItemDrinks } from './item-drinks';

describe('ItemDrinks', () => {
  let component: ItemDrinks;
  let fixture: ComponentFixture<ItemDrinks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItemDrinks]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ItemDrinks);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
