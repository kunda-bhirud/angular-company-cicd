import { TestBed } from '@angular/core/testing';

import { BeautySpaServiceService } from './beauty-spa-service.service';

describe('BeautySpaServiceService', () => {
  let service: BeautySpaServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BeautySpaServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
