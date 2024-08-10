import { TestBed } from '@angular/core/testing';

import { FilterService } from './filter.service';

describe('FilterService', () => {
  let service: FilterService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FilterService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should set and get filter value', () => {
    const filterValue = 'test';
    service.getFilterValue$().subscribe(value => {
      expect(value).toBe(filterValue);
    });
    service.setFilterValue(filterValue);
  });

  it('should set and get sort field', () => {
    const sortField = 'date';
    service.getSortField$().subscribe(value => {
      expect(value).toBe(sortField);
    });
    service.setSortField(sortField);
  });

  it('should reset filters correctly', () => {
    service.setFilterValue('test');
    service.setSortField('date');

    service.resetFilters();

    service.getFilterValue$().subscribe(value => {
      expect(value).toBe('');
    });

    service.getSortField$().subscribe(value => {
      expect(value).toBe('');
    });
  });
});
