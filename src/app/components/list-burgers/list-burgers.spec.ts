import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListBurgers } from './list-burgers';

describe('ListBurgers', () => {
  let component: ListBurgers;
  let fixture: ComponentFixture<ListBurgers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListBurgers]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListBurgers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
