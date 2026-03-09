import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InformeseguimientoPageComponent } from './informeseguimiento-page.component';

describe('InformeseguimientoPageComponent', () => {
  let component: InformeseguimientoPageComponent;
  let fixture: ComponentFixture<InformeseguimientoPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InformeseguimientoPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InformeseguimientoPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
