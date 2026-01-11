import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ItemBurgers } from './item-burgers';

describe('ItemBurgers', () => {
  let component: ItemBurgers;
  let fixture: ComponentFixture<ItemBurgers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItemBurgers]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ItemBurgers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
