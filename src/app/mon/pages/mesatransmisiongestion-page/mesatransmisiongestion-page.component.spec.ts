import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MesatransmisiongestionPageComponent } from './mesatransmisiongestion-page.component';

describe('MesatransmisiongestionPageComponent', () => {
  let component: MesatransmisiongestionPageComponent;
  let fixture: ComponentFixture<MesatransmisiongestionPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MesatransmisiongestionPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MesatransmisiongestionPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
