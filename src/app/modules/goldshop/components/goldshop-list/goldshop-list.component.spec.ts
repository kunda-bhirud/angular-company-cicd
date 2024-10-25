import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GoldshopListComponent } from './goldshop-list.component';

describe('GoldshopListComponent', () => {
  let component: GoldshopListComponent;
  let fixture: ComponentFixture<GoldshopListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GoldshopListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(GoldshopListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
