import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WeddingHomeComponent } from './wedding-home.component';

describe('WeddingHomeComponent', () => {
  let component: WeddingHomeComponent;
  let fixture: ComponentFixture<WeddingHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WeddingHomeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WeddingHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
