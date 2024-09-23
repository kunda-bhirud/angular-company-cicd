import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ElectricalDetailsComponent } from './electrical-details.component';

describe('ElectricalDetailsComponent', () => {
  let component: ElectricalDetailsComponent;
  let fixture: ComponentFixture<ElectricalDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ElectricalDetailsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ElectricalDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
