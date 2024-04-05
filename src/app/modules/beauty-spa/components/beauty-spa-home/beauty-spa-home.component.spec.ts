import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BeautySpaHomeComponent } from './beauty-spa-home.component';

describe('BeautySpaHomeComponent', () => {
  let component: BeautySpaHomeComponent;
  let fixture: ComponentFixture<BeautySpaHomeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BeautySpaHomeComponent]
    });
    fixture = TestBed.createComponent(BeautySpaHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
