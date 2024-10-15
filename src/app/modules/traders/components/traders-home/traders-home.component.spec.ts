import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TradersHomeComponent } from './traders-home.component';

describe('TradersHomeComponent', () => {
  let component: TradersHomeComponent;
  let fixture: ComponentFixture<TradersHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TradersHomeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TradersHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
