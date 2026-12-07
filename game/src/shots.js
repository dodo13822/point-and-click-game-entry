// Screenshot staging: each ?shot= stage is a real game state, reached by
// calling the game's own handlers in the same order a player would. No
// randomness, no shortcuts through the state object.
export function stageScreenshotShot(api) {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (!shot) return false;
  if (shot === 'start') {
    api.openingLine();
    return true;
  }
  if (shot === 'play') {
    api.selectInventoryItem('key');
    api.activateHotspot('chest');
    api.selectInventoryItem('key');
    return true;
  }
  if (shot === 'end') {
    api.selectInventoryItem('key');
    api.activateHotspot('chest');
    api.selectInventoryItem('oil');
    api.activateHotspot('lantern');
    return true;
  }
  return false;
}
