import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaintDetailsComponent } from './paint-details.component';

describe('PaintDetailsComponent', () => {
  let component: PaintDetailsComponent;
  let fixture: ComponentFixture<PaintDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaintDetailsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PaintDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
