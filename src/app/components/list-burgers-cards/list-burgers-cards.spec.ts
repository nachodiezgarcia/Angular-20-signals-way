import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListBurgersCards } from './list-burgers-cards';

describe('ListBurgersCards', () => {
  let component: ListBurgersCards;
  let fixture: ComponentFixture<ListBurgersCards>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListBurgersCards]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListBurgersCards);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
