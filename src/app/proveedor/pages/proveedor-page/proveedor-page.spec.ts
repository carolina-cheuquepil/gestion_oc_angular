import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProveedorPage } from './proveedor-page';

describe('ProveedorPage', () => {
  let component: ProveedorPage;
  let fixture: ComponentFixture<ProveedorPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProveedorPage],
    }).compileComponents();

    fixture = TestBed.createComponent(ProveedorPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
