import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MesatransmisionVerPageComponent } from './mesatransmision-ver-page.component';

describe('MesatransmisionVerPageComponent', () => {
  let component: MesatransmisionVerPageComponent;
  let fixture: ComponentFixture<MesatransmisionVerPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MesatransmisionVerPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MesatransmisionVerPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
