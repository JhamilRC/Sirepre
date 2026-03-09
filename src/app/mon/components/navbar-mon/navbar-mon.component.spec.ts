import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavbarMonComponent } from './navbar-mon.component';

describe('NavbarMonComponent', () => {
  let component: NavbarMonComponent;
  let fixture: ComponentFixture<NavbarMonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavbarMonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavbarMonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
