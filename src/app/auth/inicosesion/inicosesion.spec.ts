import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Inicosesion } from './inicosesion';

describe('Inicosesion', () => {
  let component: Inicosesion;
  let fixture: ComponentFixture<Inicosesion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Inicosesion],
    }).compileComponents();

    fixture = TestBed.createComponent(Inicosesion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
