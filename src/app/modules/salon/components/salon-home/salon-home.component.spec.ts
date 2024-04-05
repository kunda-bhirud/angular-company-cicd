import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SalonHomeComponent } from './salon-home.component';

describe('SalonHomeComponent', () => {
  let component: SalonHomeComponent;
  let fixture: ComponentFixture<SalonHomeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SalonHomeComponent]
    });
    fixture = TestBed.createComponent(SalonHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
