import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PremierePageCss } from './premiere-page-css';

describe('PremierePageCss', () => {
  let component: PremierePageCss;
  let fixture: ComponentFixture<PremierePageCss>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PremierePageCss],
    }).compileComponents();

    fixture = TestBed.createComponent(PremierePageCss);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
