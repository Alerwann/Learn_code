import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomeExercice } from './home-exercice';

describe('HomeExercice', () => {
  let component: HomeExercice;
  let fixture: ComponentFixture<HomeExercice>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeExercice],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeExercice);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
