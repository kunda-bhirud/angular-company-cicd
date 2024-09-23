import { TestBed } from '@angular/core/testing';

import { ElectricalService } from './electrical.service';

describe('ElectricalService', () => {
  let service: ElectricalService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ElectricalService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
