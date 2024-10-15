import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TradersListComponent } from './traders-list.component';

describe('TradersListComponent', () => {
  let component: TradersListComponent;
  let fixture: ComponentFixture<TradersListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TradersListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TradersListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
