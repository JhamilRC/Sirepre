import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardRolComponent } from './card-rol.component';

describe('CardRolComponent', () => {
  let component: CardRolComponent;
  let fixture: ComponentFixture<CardRolComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardRolComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardRolComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
