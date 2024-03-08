import { TestBed } from '@angular/core/testing';

import { DoctorCategoryService } from './doctor-category.service';

describe('DoctorCategoryService', () => {
  let service: DoctorCategoryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DoctorCategoryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
