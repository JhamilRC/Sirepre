import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MesaOficialComponentComponent } from './mesa-oficial-component.component';

describe('MesaOficialComponentComponent', () => {
  let component: MesaOficialComponentComponent;
  let fixture: ComponentFixture<MesaOficialComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MesaOficialComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MesaOficialComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
