import { mockCard } from '../../shared/mocks/mock-card';
import { ICardItem } from '../../shared/models/card-item.model';
import * as YoutubeCardsActions from './youtube-cards.actions';

describe('Youtube API Actions', () => {
  const actionSource = '[Youtube API]';

  it('should create fetchSearchResults action', () => {
    const query = 'query';
    const nextPageToken = 'nextPageToken123';
    const expectedAction = {
      type: `${YoutubeCardsActions.fetchSearchResults.type}`,
      query,
      nextPageToken,
    };

    expect(expectedAction.type).toBe(`${actionSource} Fetch Youtube Videos`);
    expect(expectedAction.query).toBe(query);
    expect(expectedAction.nextPageToken).toBe(nextPageToken);
  });

  it('should create clearAndFetchSearchResults action', () => {
    const query = 'query';
    const expectedAction = {
      type: `${YoutubeCardsActions.clearAndFetchSearchResults.type}`,
      query,
    };

    expect(expectedAction.type).toBe(
      `${actionSource} Clear and Fetch Search Results`
    );
    expect(expectedAction.query).toBe(query);
  });

  it('should create fetchSearchResultsSuccess action', () => {
    const searchItems: ICardItem[] = [mockCard];
    const nextPageToken = 'nextPageToken123';
    const expectedAction = {
      type: `${YoutubeCardsActions.fetchSearchResultsSuccess.type}`,
      searchItems,
      nextPageToken,
    };

    expect(expectedAction.type).toBe(
      `${actionSource} Fetch Youtube Videos Success`
    );
    expect(expectedAction.searchItems).toEqual(searchItems);
    expect(expectedAction.nextPageToken).toBe(nextPageToken);
  });

  it('should create fetchSearchResultsFailed action', () => {
    const expectedAction = {
      type: `${YoutubeCardsActions.fetchSearchResultsFailed.type}`,
    };

    expect(expectedAction.type).toBe(
      `${actionSource} Fetch Youtube Videos Failed`
    );
  });

  it('should create clearSearchResults action', () => {
    const expectedAction = {
      type: `${YoutubeCardsActions.clearSearchResults.type}`,
    };

    expect(expectedAction.type).toBe(`${actionSource} Clear Search Results`);
  });

  it('should create setCurrentPage action', () => {
    const page = 2;
    const expectedAction = {
      type: `${YoutubeCardsActions.setCurrentPage.type}`,
      page,
    };

    expect(expectedAction.type).toBe(`${actionSource} Set Current Page`);
    expect(expectedAction.page).toBe(page);
  });

  it('should create toggleFavorite action', () => {
    const cardId = 'card';
    const expectedAction = {
      type: `${YoutubeCardsActions.toggleFavorite.type}`,
      cardId,
    };

    expect(expectedAction.type).toBe(`${actionSource} Toggle Favorite`);
    expect(expectedAction.cardId).toBe(cardId);
  });
});
