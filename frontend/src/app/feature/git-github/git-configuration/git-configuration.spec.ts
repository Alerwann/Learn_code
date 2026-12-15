import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GitConfiguration } from './git-configuration';

describe('GitConfiguration', () => {
  let component: GitConfiguration;
  let fixture: ComponentFixture<GitConfiguration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GitConfiguration],
    }).compileComponents();

    fixture = TestBed.createComponent(GitConfiguration);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
