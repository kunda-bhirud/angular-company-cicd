import { TestBed } from '@angular/core/testing';

import { PlywoodService } from './plywood.service';

describe('PlywoodService', () => {
  let service: PlywoodService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PlywoodService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
