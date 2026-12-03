import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CardCours } from './card-cours';

describe('CardCours', () => {
  let component: CardCours;
  let fixture: ComponentFixture<CardCours>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardCours],
    }).compileComponents();

    fixture = TestBed.createComponent(CardCours);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
