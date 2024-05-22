import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BusinessSelectionComponent } from './business-selection.component';

describe('BusinessSelectionComponent', () => {
  let component: BusinessSelectionComponent;
  let fixture: ComponentFixture<BusinessSelectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BusinessSelectionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(BusinessSelectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
