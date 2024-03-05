import { TestBed } from '@angular/core/testing';

import { BeautySpaService } from './beauty-spa.service';

describe('BeautySpaService', () => {
  let service: BeautySpaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BeautySpaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
