import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlywoodHomeComponent } from './plywood-home.component';

describe('PlywoodHomeComponent', () => {
  let component: PlywoodHomeComponent;
  let fixture: ComponentFixture<PlywoodHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlywoodHomeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PlywoodHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
