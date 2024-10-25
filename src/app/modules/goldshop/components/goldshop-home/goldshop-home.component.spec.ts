import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GoldshopHomeComponent } from './goldshop-home.component';

describe('GoldshopHomeComponent', () => {
  let component: GoldshopHomeComponent;
  let fixture: ComponentFixture<GoldshopHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GoldshopHomeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(GoldshopHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
