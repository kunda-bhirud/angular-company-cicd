import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarservicesListComponent } from './carservices-list.component';

describe('CarservicesListComponent', () => {
  let component: CarservicesListComponent;
  let fixture: ComponentFixture<CarservicesListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarservicesListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CarservicesListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
