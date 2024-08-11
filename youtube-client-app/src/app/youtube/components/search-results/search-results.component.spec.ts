import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StoreModule } from '@ngrx/store';

import { ICardItem } from '../../../shared/models/card-item.model';
import { SearchResultsComponent } from './search-results.component';

describe('SearchResultsComponent', () => {
  let component: SearchResultsComponent;
  let fixture: ComponentFixture<SearchResultsComponent>;
  let mockCardItem: ICardItem;

  beforeEach(async () => {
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

    await TestBed.configureTestingModule({
      imports: [StoreModule.forRoot({})],
      declarations: [SearchResultsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SearchResultsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the correct number of app-search-item components', () => {
    const mockItems: ICardItem[] = [
      {
        ...mockCardItem,
        id: '1',
        snippet: { ...mockCardItem.snippet, title: 'Test Video 1' },
      },
      {
        ...mockCardItem,
        id: '2',
        snippet: { ...mockCardItem.snippet, title: 'Test Video 2' },
      },
      {
        ...mockCardItem,
        id: '3',
        snippet: { ...mockCardItem.snippet, title: 'Test Video 3' },
      },
    ];

    component.searchItemsSignal.set(mockItems);
    component.filterItems();
    fixture.detectChanges();

    const searchItemComponents =
      fixture.nativeElement.querySelectorAll('app-search-item');
    expect(searchItemComponents.length).toBe(mockItems.length);
  });

  it('should unsubscribe on ngOnDestroy', () => {
    const unsubscribeSpy = jest.spyOn(component.subscription, 'unsubscribe');

    component.ngOnDestroy();

    expect(unsubscribeSpy).toHaveBeenCalled();
  });
});
