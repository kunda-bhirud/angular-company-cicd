import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaintHomeComponent } from './paint-home.component';

describe('PaintHomeComponent', () => {
  let component: PaintHomeComponent;
  let fixture: ComponentFixture<PaintHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaintHomeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PaintHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
