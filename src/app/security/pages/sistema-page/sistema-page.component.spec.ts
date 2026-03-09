import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SistemaPageComponent } from './sistema-page.component';

describe('SistemaPageComponent', () => {
  let component: SistemaPageComponent;
  let fixture: ComponentFixture<SistemaPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SistemaPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SistemaPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
