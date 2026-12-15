import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GitCours } from './git-cours';

describe('GitCours', () => {
  let component: GitCours;
  let fixture: ComponentFixture<GitCours>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GitCours],
    }).compileComponents();

    fixture = TestBed.createComponent(GitCours);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
