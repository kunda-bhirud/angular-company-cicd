import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarservicesHomeComponent } from './carservices-home.component';

describe('CarservicesHomeComponent', () => {
  let component: CarservicesHomeComponent;
  let fixture: ComponentFixture<CarservicesHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarservicesHomeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CarservicesHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
