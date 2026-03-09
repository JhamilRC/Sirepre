import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RequisitousuarioPageComponent } from './requisitousuario-page.component';

describe('RequisitousuarioPageComponent', () => {
  let component: RequisitousuarioPageComponent;
  let fixture: ComponentFixture<RequisitousuarioPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RequisitousuarioPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RequisitousuarioPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
