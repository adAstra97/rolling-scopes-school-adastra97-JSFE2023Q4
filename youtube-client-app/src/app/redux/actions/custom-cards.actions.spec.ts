import { mockCard } from '../../shared/mocks/mock-card';
import { ICardItem } from '../../shared/models/card-item.model';
import * as CustomCardsActions from './custom-cards.actions';

describe('Custom Card Actions', () => {
  describe('createCustomCard', () => {
    it('should create an action to create a custom card', () => {
      const customCard: ICardItem = mockCard;
      const expectedAction = {
        type: `${CustomCardsActions.createCustomCard.type}`,
        customCard,
      };

      const action = CustomCardsActions.createCustomCard({ customCard });
      expect(action).toEqual(expectedAction);

      expect(action.type).toBe('[Custom Card] Create Custom Card');
      expect(action.customCard).toEqual(customCard);
    });
  });

  describe('deleteCustomCard', () => {
    it('should create an action to delete a custom card', () => {
      const customCard: ICardItem = mockCard;
      const customCardId =
        typeof customCard.id === 'string'
          ? customCard.id
          : customCard.id.videoId;
      const expectedAction = {
        type: `${CustomCardsActions.deleteCustomCard.type}`,
        customCardId: customCard.id,
      };

      const action = CustomCardsActions.deleteCustomCard({
        customCardId,
      });
      expect(action).toEqual(expectedAction);

      expect(action.type).toBe('[Custom Card] Delete Custom Card');
      expect(action.customCardId).toEqual(customCardId);
    });
  });
});
