import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StainlessSteelHomeComponent } from './stainless-steel-home.component';

describe('StainlessSteelHomeComponent', () => {
  let component: StainlessSteelHomeComponent;
  let fixture: ComponentFixture<StainlessSteelHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StainlessSteelHomeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(StainlessSteelHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
