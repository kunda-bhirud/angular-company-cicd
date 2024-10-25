import { TestBed } from '@angular/core/testing';

import { GoldshopService } from './goldshop.service';

describe('GoldshopService', () => {
  let service: GoldshopService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GoldshopService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
