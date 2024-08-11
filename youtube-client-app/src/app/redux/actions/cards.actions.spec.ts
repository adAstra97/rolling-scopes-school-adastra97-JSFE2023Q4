import * as CardsActions from './cards.actions';

describe('All Cards Actions', () => {
  it('should create an action to clear all state', () => {
    const expectedAction = {
      type: `${CardsActions.clearAllState.type}`,
    };
    const action = CardsActions.clearAllState();
    expect(action).toEqual(expectedAction);
  });
});
