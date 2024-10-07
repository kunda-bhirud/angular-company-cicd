import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlywoodListComponent } from './plywood-list.component';

describe('PlywoodListComponent', () => {
  let component: PlywoodListComponent;
  let fixture: ComponentFixture<PlywoodListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlywoodListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PlywoodListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
