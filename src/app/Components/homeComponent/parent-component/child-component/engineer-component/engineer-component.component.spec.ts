import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EngineerComponentComponent } from './engineer-component.component';

describe('EngineerComponentComponent', () => {
  let component: EngineerComponentComponent;
  let fixture: ComponentFixture<EngineerComponentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EngineerComponentComponent]
    });
    fixture = TestBed.createComponent(EngineerComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
