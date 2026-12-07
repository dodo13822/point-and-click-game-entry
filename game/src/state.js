// The game's mutable state: one small object, built fresh and reset in place.
// The puzzle is three flags: the chest is open, the wick is fitted, the lamp burns.
export function createGameState() {
  return {
    selectedItem: 'key',
    marenLineIndex: 0,
    chestOpen: false,
    wickFitted: false,
    lanternLit: false,
    won: false,
    muted: false,
    dialogueSpeaker: 'Maren',
    dialogueText: '',
  };
}

export function resetGameState(state) {
  const fresh = createGameState();
  fresh.muted = state.muted;
  Object.assign(state, fresh);
}

export function isPuzzleComplete(state) {
  return state.chestOpen && state.wickFitted && state.lanternLit;
}
