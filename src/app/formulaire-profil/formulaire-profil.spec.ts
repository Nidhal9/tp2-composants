import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormulaireProfil } from './formulaire-profil';

describe('FormulaireProfil', () => {
  let component: FormulaireProfil;
  let fixture: ComponentFixture<FormulaireProfil>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormulaireProfil],
    }).compileComponents();

    fixture = TestBed.createComponent(FormulaireProfil);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
