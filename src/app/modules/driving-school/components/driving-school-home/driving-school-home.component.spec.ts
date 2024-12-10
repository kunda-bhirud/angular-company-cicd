import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DrivingSchoolHomeComponent } from './driving-school-home.component';

describe('DrivingSchoolHomeComponent', () => {
  let component: DrivingSchoolHomeComponent;
  let fixture: ComponentFixture<DrivingSchoolHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DrivingSchoolHomeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DrivingSchoolHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
