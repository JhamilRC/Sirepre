import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportetransmisionPageComponent } from './reportetransmision-page.component';

describe('ReportetransmisionPageComponent', () => {
  let component: ReportetransmisionPageComponent;
  let fixture: ComponentFixture<ReportetransmisionPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReportetransmisionPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReportetransmisionPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
