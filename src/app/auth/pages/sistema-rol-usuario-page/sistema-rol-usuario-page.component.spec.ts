import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SistemaRolUsuarioPageComponent } from './sistema-rol-usuario-page.component';

describe('SistemaRolUsuarioPageComponent', () => {
  let component: SistemaRolUsuarioPageComponent;
  let fixture: ComponentFixture<SistemaRolUsuarioPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SistemaRolUsuarioPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SistemaRolUsuarioPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
