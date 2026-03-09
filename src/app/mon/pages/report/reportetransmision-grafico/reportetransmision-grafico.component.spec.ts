import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportetransmisionGraficoComponent } from './reportetransmision-grafico.component';

describe('ReportetransmisionGraficoComponent', () => {
  let component: ReportetransmisionGraficoComponent;
  let fixture: ComponentFixture<ReportetransmisionGraficoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReportetransmisionGraficoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReportetransmisionGraficoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
