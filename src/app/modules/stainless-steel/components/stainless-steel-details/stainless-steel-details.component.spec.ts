import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StainlessSteelDetailsComponent } from './stainless-steel-details.component';

describe('StainlessSteelDetailsComponent', () => {
  let component: StainlessSteelDetailsComponent;
  let fixture: ComponentFixture<StainlessSteelDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StainlessSteelDetailsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(StainlessSteelDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
