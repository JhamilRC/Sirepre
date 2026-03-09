import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReporteporusuarioPageComponent } from './reporteporusuario-page.component';

describe('ReporteporusuarioPageComponent', () => {
  let component: ReporteporusuarioPageComponent;
  let fixture: ComponentFixture<ReporteporusuarioPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReporteporusuarioPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReporteporusuarioPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
