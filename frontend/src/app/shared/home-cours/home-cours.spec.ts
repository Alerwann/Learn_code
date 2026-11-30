import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomeCours } from './home-cours';

describe('HomeCours', () => {
  let component: HomeCours;
  let fixture: ComponentFixture<HomeCours>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeCours],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeCours);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
