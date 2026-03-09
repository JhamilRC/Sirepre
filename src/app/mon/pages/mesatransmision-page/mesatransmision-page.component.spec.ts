import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MesatransmisionPageComponent } from './mesatransmision-page.component';

describe('MesatransmisionPageComponent', () => {
  let component: MesatransmisionPageComponent;
  let fixture: ComponentFixture<MesatransmisionPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MesatransmisionPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MesatransmisionPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
