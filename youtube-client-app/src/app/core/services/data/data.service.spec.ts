import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Store } from '@ngrx/store';
import { of } from 'rxjs';

import { ICardItem } from '../../../shared/models/card-item.model';
import { ISearchResponse } from '../../../shared/models/search-response.model';
import { DataService } from './data.service';

describe('DataService', () => {
  let service: DataService;
  let httpTestingController: HttpTestingController;
  let store: Store;
  let mockCardItem: ICardItem;
  let mockItemResponse: ISearchResponse;

  beforeEach(() => {
    mockCardItem = {
      kind: 'youtube#video',
      id: '123',
      snippet: {
        publishedAt: '2023-01-01T00:00:00Z',
        title: 'Test Video',
        description: 'Description of the test video',
        thumbnails: {
          medium: {
            url: 'http://example.com/thumbnail.jpg',
          },
          high: {
            url: 'http://example.com/thumbnail.jpg',
          },
        },
        tags: [],
      },
      statistics: {
        viewCount: '1000',
        likeCount: '100',
        favoriteCount: '10',
        commentCount: '20',
      },
    };

    mockItemResponse = {
      kind: 'youtube#searchListResponse',
      etag: 'etag123',
      pageInfo: {
        totalResults: 1,
        resultsPerPage: 1,
      },
      items: [mockCardItem],
    };

    const storeMock = {
      select: jest.fn(),
    };

    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        DataService,
        { provide: Store, useValue: storeMock },
      ],
    }).compileComponents();

    service = TestBed.inject(DataService);
    store = TestBed.inject(Store);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(async () => {
    httpTestingController.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should set and get search query', () => {
    const query = 'bla-bla';
    service.setSearchQuery(query);
    expect(service.getSearchQuery()).toBe(query);
  });

  it('should clear search items and next page token if query is empty', async () => {
    await service.getSearchItems('');
    expect(service.searchItemsSignal()).toEqual([]);
    expect(service.getNextToken()).toBe('');
  });

  it('should fetch item by ID', async () => {
    const itemId = '123';
    const fetchPromise = service.getItemById(itemId);
    const req = httpTestingController.expectOne(`videos?id=${itemId}`);

    expect(req.request.method).toEqual('GET');
    req.flush(mockItemResponse);

    await fetchPromise;

    expect(service.selectedItemSignal()).toEqual(mockCardItem);
  });

  it('should handle error when fetching item by ID', async () => {
    console.error = jest.fn();

    const itemId = '123';
    const fetchPromise = service.getItemById(itemId);
    const req = httpTestingController.expectOne(`videos?id=${itemId}`);
    req.error(new ProgressEvent('Network error'));

    await fetchPromise;

    expect(service.selectedItemSignal()).toBeNull();
  });

  it('should return custom card by ID from store', () => {
    const itemId = '123';

    const mockedStore = jest.mocked(store);
    mockedStore.select.mockReturnValue(of(mockCardItem));

    service.getCustomCardById$(itemId).subscribe(card => {
      expect(card).toEqual(mockCardItem);
    });
  });
});
