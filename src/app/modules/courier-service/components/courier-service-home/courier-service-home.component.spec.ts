import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourierServiceHomeComponent } from './courier-service-home.component';

describe('CourierServiceHomeComponent', () => {
  let component: CourierServiceHomeComponent;
  let fixture: ComponentFixture<CourierServiceHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourierServiceHomeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CourierServiceHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
