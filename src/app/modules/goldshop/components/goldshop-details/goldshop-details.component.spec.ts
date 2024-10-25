import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GoldshopDetailsComponent } from './goldshop-details.component';

describe('GoldshopDetailsComponent', () => {
  let component: GoldshopDetailsComponent;
  let fixture: ComponentFixture<GoldshopDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GoldshopDetailsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(GoldshopDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
