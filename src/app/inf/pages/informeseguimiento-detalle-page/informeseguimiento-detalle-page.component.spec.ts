import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InformeseguimientoDetallePageComponent } from './informeseguimiento-detalle-page.component';

describe('InformeseguimientoDetallePageComponent', () => {
  let component: InformeseguimientoDetallePageComponent;
  let fixture: ComponentFixture<InformeseguimientoDetallePageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InformeseguimientoDetallePageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InformeseguimientoDetallePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
