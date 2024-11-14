import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CharteredAccountantDetailsComponent } from './chartered-accountant-details.component';

describe('CharteredAccountantDetailsComponent', () => {
  let component: CharteredAccountantDetailsComponent;
  let fixture: ComponentFixture<CharteredAccountantDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CharteredAccountantDetailsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CharteredAccountantDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
