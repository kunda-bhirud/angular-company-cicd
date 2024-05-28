import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BeautySpaRegistrationComponent } from './beauty-spa-registration.component';

describe('BeautySpaRegistrationComponent', () => {
  let component: BeautySpaRegistrationComponent;
  let fixture: ComponentFixture<BeautySpaRegistrationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BeautySpaRegistrationComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(BeautySpaRegistrationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
