import { TestBed } from '@angular/core/testing';
import { SubcategorydetailsService } from './subcategorydetails.service';

describe('SubcategorydetailsService', () => {
  let service: SubcategorydetailsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SubcategorydetailsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
