import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourierServiceListComponent } from './courier-service-list.component';

describe('CourierServiceListComponent', () => {
  let component: CourierServiceListComponent;
  let fixture: ComponentFixture<CourierServiceListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourierServiceListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CourierServiceListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
