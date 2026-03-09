import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SistemaGestionPageComponent } from './sistema-gestion-page.component';

describe('SistemaGestionPageComponent', () => {
  let component: SistemaGestionPageComponent;
  let fixture: ComponentFixture<SistemaGestionPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SistemaGestionPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SistemaGestionPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
