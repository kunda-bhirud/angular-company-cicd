import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CharteredAccountantListComponent } from './chartered-accountant-list.component';

describe('CharteredAccountantListComponent', () => {
  let component: CharteredAccountantListComponent;
  let fixture: ComponentFixture<CharteredAccountantListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CharteredAccountantListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CharteredAccountantListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
