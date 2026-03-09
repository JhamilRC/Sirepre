import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InformeseguimientoReportePageComponent } from './informeseguimiento-reporte-page.component';

describe('InformeseguimientoReportePageComponent', () => {
  let component: InformeseguimientoReportePageComponent;
  let fixture: ComponentFixture<InformeseguimientoReportePageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InformeseguimientoReportePageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InformeseguimientoReportePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
