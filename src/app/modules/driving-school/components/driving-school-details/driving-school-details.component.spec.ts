import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DrivingSchoolDetailsComponent } from './driving-school-details.component';

describe('DrivingSchoolDetailsComponent', () => {
  let component: DrivingSchoolDetailsComponent;
  let fixture: ComponentFixture<DrivingSchoolDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DrivingSchoolDetailsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DrivingSchoolDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
