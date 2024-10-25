import { TestBed } from '@angular/core/testing';

import { CharteredAccountantService } from './chartered-accountant.service';

describe('CharteredAccountantService', () => {
  let service: CharteredAccountantService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CharteredAccountantService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
