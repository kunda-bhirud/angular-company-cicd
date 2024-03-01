import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BeautySpaDetailsComponent } from './beauty-spa-details.component';

describe('BeautySpaDetailsComponent', () => {
  let component: BeautySpaDetailsComponent;
  let fixture: ComponentFixture<BeautySpaDetailsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BeautySpaDetailsComponent]
    });
    fixture = TestBed.createComponent(BeautySpaDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
