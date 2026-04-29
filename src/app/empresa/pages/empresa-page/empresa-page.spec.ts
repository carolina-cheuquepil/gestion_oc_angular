import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmpresaPage } from './empresa-page';

describe('EmpresaPage', () => {
  let component: EmpresaPage;
  let fixture: ComponentFixture<EmpresaPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmpresaPage],
    }).compileComponents();

    fixture = TestBed.createComponent(EmpresaPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
