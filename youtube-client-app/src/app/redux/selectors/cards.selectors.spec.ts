import { mockCard } from '../../shared/mocks/mock-card';
import { ICardsState } from '../state.models';
import * as CardsSelectors from './cards.selectors';

describe('cardsSelectors', () => {
  const initialState: ICardsState = {
    cards: {
      '1': { ...mockCard, id: '1' },
      '2': { ...mockCard, id: '2' },
      '3': { ...mockCard, id: '3' },
    },
    youtubeIds: ['1', '2'],
    customIds: ['3'],
    favoriteIds: ['1'],
    currentPage: 1,
  };

  it('should select YouTube cards', () => {
    const result = CardsSelectors.selectYoutubeCards.projector(initialState);
    expect(result).toEqual([
      { ...mockCard, id: '1' },
      { ...mockCard, id: '2' },
    ]);
  });

  it('should select custom cards', () => {
    const result = CardsSelectors.selectCustomCards.projector(initialState);
    expect(result).toEqual([{ ...mockCard, id: '3' }]);
  });

  it('should select favorite cards', () => {
    const result = CardsSelectors.selectFavoriteCards.projector(initialState);
    expect(result).toEqual([{ ...mockCard, id: '1' }]);
  });

  it('should select the current page', () => {
    const result = CardsSelectors.selectCurrentPage.projector(initialState);
    expect(result).toBe(1);
  });

  it('should select YouTube and custom cards per page', () => {
    const result = CardsSelectors.selectYoutubeAndCustomCardsPerPage.projector(
      CardsSelectors.selectCustomCards.projector(initialState),
      CardsSelectors.selectYoutubeCards.projector(initialState),
      CardsSelectors.selectCurrentPage.projector(initialState)
    );
    expect(result).toEqual([
      { ...mockCard, id: '3' },
      { ...mockCard, id: '1' },
      { ...mockCard, id: '2' },
    ]);
  });

  it('should select custom card by ID', () => {
    const result = CardsSelectors.selectCustomCardById('3').projector(
      CardsSelectors.selectCustomCards.projector(initialState)
    );
    expect(result).toEqual({ ...mockCard, id: '3' });
  });
});
