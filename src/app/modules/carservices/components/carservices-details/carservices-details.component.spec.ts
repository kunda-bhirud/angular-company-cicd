import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarservicesDetailsComponent } from './carservices-details.component';

describe('CarservicesDetailsComponent', () => {
  let component: CarservicesDetailsComponent;
  let fixture: ComponentFixture<CarservicesDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarservicesDetailsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CarservicesDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
