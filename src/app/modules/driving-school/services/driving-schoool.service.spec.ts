import { TestBed } from '@angular/core/testing';

import { DrivingSchooolService } from './driving-schoool.service';

describe('DrivingSchooolService', () => {
  let service: DrivingSchooolService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DrivingSchooolService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
