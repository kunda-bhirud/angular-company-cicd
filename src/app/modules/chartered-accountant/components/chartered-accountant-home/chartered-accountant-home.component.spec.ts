import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CharteredAccountantHomeComponent } from './chartered-accountant-home.component';

describe('CharteredAccountantHomeComponent', () => {
  let component: CharteredAccountantHomeComponent;
  let fixture: ComponentFixture<CharteredAccountantHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CharteredAccountantHomeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CharteredAccountantHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
