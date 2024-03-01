import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BeautySpaListComponent } from './beauty-spa-list.component';

describe('BeautySpaListComponent', () => {
  let component: BeautySpaListComponent;
  let fixture: ComponentFixture<BeautySpaListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BeautySpaListComponent]
    });
    fixture = TestBed.createComponent(BeautySpaListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
