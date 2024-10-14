import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SanitaryHomeComponent } from './sanitary-home.component';

describe('SanitaryHomeComponent', () => {
  let component: SanitaryHomeComponent;
  let fixture: ComponentFixture<SanitaryHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SanitaryHomeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SanitaryHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
