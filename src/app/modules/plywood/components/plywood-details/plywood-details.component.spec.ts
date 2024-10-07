import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlywoodDetailsComponent } from './plywood-details.component';

describe('PlywoodDetailsComponent', () => {
  let component: PlywoodDetailsComponent;
  let fixture: ComponentFixture<PlywoodDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlywoodDetailsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PlywoodDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
