import { TestBed } from '@angular/core/testing';

import { StainlessSteelService } from './stainless-steel.service';

describe('StainlessSteelService', () => {
  let service: StainlessSteelService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StainlessSteelService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
