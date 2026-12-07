// Hotspots: the three usable places in the study, their place on the scene,
// and what happens when the player clicks one, with or without an item held.
// Rectangles are fractions of the scene area, tuned against the painted art.
import { NARRATION } from './config.js';
import { showNarration, talkToMaren } from './dialogue.js';

export const HOTSPOTS = [
  {
    id: 'maren',
    label: 'Maren \u2014 the Keeper',
    rect: { x: 0.2, y: 0.16, w: 0.21, h: 0.84 },
  },
  {
    id: 'lantern',
    label: 'Wall Lantern',
    rect: { x: 0.745, y: 0.03, w: 0.09, h: 0.37 },
  },
  {
    id: 'chest',
    label: 'Sea Chest',
    rect: { x: 0.665, y: 0.71, w: 0.26, h: 0.29 },
  },
];

export function hotspotLabel(hotspot, state) {
  if (hotspot.id === 'chest' && state.chestOpen) return 'Sea Chest (open)';
  if (hotspot.id === 'lantern' && state.lanternLit) return 'Wall Lantern (lit)';
  return hotspot.label;
}

function useItemOnMaren(state, item, render, sounds) {
  // Talking to Maren is always the action: she cycles her lines and
  // remembers what the player has already done.
  talkToMaren(state, render);
  sounds.blip();
}

function useItemOnChest(state, item, render, sounds) {
  if (state.chestOpen) {
    showNarration(state, NARRATION.chestOpenAgain, render);
    sounds.blip();
    return;
  }
  if (item === 'key') {
    state.chestOpen = true;
    state.wickFitted = true;
    showNarration(state, NARRATION.chestOpened, render);
    sounds.chime();
    return;
  }
  if (item === 'oil') {
    showNarration(state, NARRATION.oilOnChest, render);
  } else {
    showNarration(state, NARRATION.chestLocked, render);
  }
  sounds.blip();
}

function useItemOnLantern(state, item, render, sounds) {
  if (state.lanternLit) {
    showNarration(state, NARRATION.lanternLit, render);
    sounds.blip();
    return;
  }
  if (!state.wickFitted) {
    if (item === 'key') {
      showNarration(state, NARRATION.keyOnLantern, render);
    } else {
      showNarration(state, NARRATION.lanternDark, render);
    }
    sounds.blip();
    return;
  }
  if (item === 'oil') {
    state.lanternLit = true;
    state.won = true;
    showNarration(state, NARRATION.lanternLit, render);
    sounds.ignite();
    return;
  }
  showNarration(state, NARRATION.lanternNeedsOil, render);
  sounds.blip();
}

export function activateHotspot(state, hotspotId, render, sounds) {
  if (state.won && hotspotId !== 'maren') return;
  const held = state.selectedItem;
  if (hotspotId === 'maren') useItemOnMaren(state, held, render, sounds);
  else if (hotspotId === 'chest') useItemOnChest(state, held, render, sounds);
  else if (hotspotId === 'lantern') useItemOnLantern(state, held, render, sounds);
}

export function buildHotspotButtons(sceneElement, state, onActivate) {
  const buttons = new Map();
  for (const hotspot of HOTSPOTS) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'hotspot';
    button.dataset.hotspot = hotspot.id;
    button.style.left = `${hotspot.rect.x * 100}%`;
    button.style.top = `${hotspot.rect.y * 100}%`;
    button.style.width = `${hotspot.rect.w * 100}%`;
    button.style.height = `${hotspot.rect.h * 100}%`;
    const label = document.createElement('span');
    label.className = 'hotspot-label';
    label.textContent = hotspotLabel(hotspot, state);
    button.appendChild(label);
    button.addEventListener('click', () => onActivate(hotspot.id));
    sceneElement.appendChild(button);
    buttons.set(hotspot.id, button);
  }
  return buttons;
}

export function refreshHotspotLabels(buttons, state) {
  for (const hotspot of HOTSPOTS) {
    const button = buttons.get(hotspot.id);
    if (!button) continue;
    const label = button.querySelector('.hotspot-label');
    if (label) label.textContent = hotspotLabel(hotspot, state);
    button.setAttribute('aria-label', hotspotLabel(hotspot, state));
  }
}
