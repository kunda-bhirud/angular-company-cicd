import { TestBed } from '@angular/core/testing';

import { SanitaryService } from './sanitary.service';

describe('SanitaryService', () => {
  let service: SanitaryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SanitaryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
