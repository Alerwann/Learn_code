import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CssCours } from './css-cours';

describe('CssCours', () => {
  let component: CssCours;
  let fixture: ComponentFixture<CssCours>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CssCours],
    }).compileComponents();

    fixture = TestBed.createComponent(CssCours);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
