import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Videogames } from './videogames';

describe('Videogames', () => {
  let component: Videogames;
  let fixture: ComponentFixture<Videogames>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Videogames],
    }).compileComponents();

    fixture = TestBed.createComponent(Videogames);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
