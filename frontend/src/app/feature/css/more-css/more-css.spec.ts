import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MoreCss } from './more-css';

describe('MoreCss', () => {
  let component: MoreCss;
  let fixture: ComponentFixture<MoreCss>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MoreCss],
    }).compileComponents();

    fixture = TestBed.createComponent(MoreCss);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
