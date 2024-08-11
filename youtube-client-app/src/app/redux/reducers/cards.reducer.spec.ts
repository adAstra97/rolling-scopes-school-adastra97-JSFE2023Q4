import { mockCard } from '../../shared/mocks/mock-card';
import * as CustomCardsActions from '../actions/custom-cards.actions';
import * as YoutubeCardsActions from '../actions/youtube-cards.actions';
import { cardsReducer, initialState } from './cards.reducer';

describe('cardsReducer', () => {
  it('should handle fetchSearchResultsSuccess', () => {
    const state = initialState;
    const action = YoutubeCardsActions.fetchSearchResultsSuccess({
      searchItems: [mockCard],
      nextPageToken: 'token123',
    });

    const newState = cardsReducer(state, action);

    expect(newState.cards).toEqual({
      '123': { ...mockCard },
    });
    expect(newState.youtubeIds).toEqual(['123']);
    expect(newState.nextPageToken).toBe('token123');
  });

  it('should handle toggleFavorite', () => {
    const state = {
      ...initialState,
      favoriteIds: ['1'],
    };

    const action = YoutubeCardsActions.toggleFavorite({ cardId: '1' });
    const newState = cardsReducer(state, action);

    expect(newState.favoriteIds).toEqual([]);

    const actionAdd = YoutubeCardsActions.toggleFavorite({ cardId: '2' });
    const newStateAdd = cardsReducer(newState, actionAdd);

    expect(newStateAdd.favoriteIds).toEqual(['2']);
  });

  it('should handle createCustomCard', () => {
    const state = initialState;
    const customCard = mockCard;
    const action = CustomCardsActions.createCustomCard({ customCard });

    const newState = cardsReducer(state, action);

    expect(newState.customIds).toEqual(['123']);
    expect(newState.cards['123']).toEqual(customCard);
  });

  it('should handle deleteCustomCard', () => {
    const state = {
      ...initialState,
      cards: {
        '123': { ...mockCard },
      },
      customIds: ['123'],
    };

    const action = CustomCardsActions.deleteCustomCard({ customCardId: '123' });
    const newState = cardsReducer(state, action);

    expect(newState.customIds).toEqual([]);
    expect(newState.cards).toEqual({});
  });

  it('should handle setCurrentPage', () => {
    const state = initialState;
    const action = YoutubeCardsActions.setCurrentPage({ page: 2 });
    const newState = cardsReducer(state, action);

    expect(newState.currentPage).toBe(2);
  });
});
