import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StainlessSteelListComponent } from './stainless-steel-list.component';

describe('StainlessSteelListComponent', () => {
  let component: StainlessSteelListComponent;
  let fixture: ComponentFixture<StainlessSteelListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StainlessSteelListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(StainlessSteelListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
