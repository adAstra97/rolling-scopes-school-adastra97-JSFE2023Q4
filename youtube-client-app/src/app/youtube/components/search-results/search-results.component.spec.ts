import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StoreModule } from '@ngrx/store';

import { cardsReducer } from '../../../redux/reducers/cards.reducer';
import { mockCard } from '../../../shared/mocks/mock-card';
import { ICardItem } from '../../../shared/models/card-item.model';
import { SearchResultsComponent } from './search-results.component';

describe('SearchResultsComponent', () => {
  let component: SearchResultsComponent;
  let fixture: ComponentFixture<SearchResultsComponent>;
  let mockCardItem: ICardItem;

  beforeEach(async () => {
    mockCardItem = mockCard;

    await TestBed.configureTestingModule({
      imports: [StoreModule.forRoot({ cards: cardsReducer })],
      declarations: [SearchResultsComponent],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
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
