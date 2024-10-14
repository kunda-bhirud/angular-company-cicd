import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SanitaryDetailsComponent } from './sanitary-details.component';

describe('SanitaryDetailsComponent', () => {
  let component: SanitaryDetailsComponent;
  let fixture: ComponentFixture<SanitaryDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SanitaryDetailsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SanitaryDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
