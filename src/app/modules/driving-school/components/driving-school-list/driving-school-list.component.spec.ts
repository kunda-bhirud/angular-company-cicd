import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DrivingSchoolListComponent } from './driving-school-list.component';

describe('DrivingSchoolListComponent', () => {
  let component: DrivingSchoolListComponent;
  let fixture: ComponentFixture<DrivingSchoolListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DrivingSchoolListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DrivingSchoolListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
