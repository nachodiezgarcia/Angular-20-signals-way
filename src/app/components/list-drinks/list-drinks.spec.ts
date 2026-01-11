import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListDrinks } from './list-drinks';

describe('ListDrinks', () => {
  let component: ListDrinks;
  let fixture: ComponentFixture<ListDrinks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListDrinks]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListDrinks);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
