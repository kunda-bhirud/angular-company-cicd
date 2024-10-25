import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourierServiceDetailsComponent } from './courier-service-details.component';

describe('CourierServiceDetailsComponent', () => {
  let component: CourierServiceDetailsComponent;
  let fixture: ComponentFixture<CourierServiceDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourierServiceDetailsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CourierServiceDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
