import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SanitaryListComponent } from './sanitary-list.component';

describe('SanitaryListComponent', () => {
  let component: SanitaryListComponent;
  let fixture: ComponentFixture<SanitaryListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SanitaryListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SanitaryListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
