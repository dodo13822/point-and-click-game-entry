// Wiring: builds the page's pieces, renders state into them, and hands the
// player's clicks and keys to the hotspot and dialogue rules.
import { ITEMS, WIN_TEXT, WIN_TITLE } from './config.js';
import { createGameState, resetGameState } from './state.js';
import { openingLine } from './dialogue.js';
import {
  activateHotspot,
  buildHotspotButtons,
  refreshHotspotLabels,
} from './hotspots.js';
import { SoundBoard } from './audio.js';
import { stageScreenshotShot } from './shots.js';

const state = createGameState();
const sounds = new SoundBoard();

const sceneElement = document.getElementById('scene');
const dialoguePortrait = document.getElementById('dialogue-portrait');
const dialogueName = document.getElementById('dialogue-name');
const dialogueText = document.getElementById('dialogue-text');
const inventorySlots = document.getElementById('inventory-slots');
const inventoryHint = document.getElementById('inventory-hint');
const winGlow = document.getElementById('win-glow');
const lightBeam = document.getElementById('light-beam');
const winPanel = document.getElementById('win-panel');
const winMessage = document.getElementById('win-message');
const playAgainButton = document.getElementById('play-again');
const muteButton = document.getElementById('mute-button');
const restartButton = document.getElementById('restart-button');

function renderDialogue() {
  dialogueName.textContent = state.dialogueSpeaker;
  dialogueText.textContent = state.dialogueText;
  // The portrait is always Maren; when Wren narrates it is shown dimmed and
  // grey, so the speaker name and the picture never disagree.
  dialoguePortrait.classList.toggle('narrator', state.dialogueSpeaker !== 'Maren');
}

function renderInventory() {
  inventorySlots.innerHTML = '';
  for (const item of ITEMS) {
    const slot = document.createElement('button');
    slot.type = 'button';
    slot.className = 'inventory-slot';
    slot.dataset.item = item.id;
    if (state.selectedItem === item.id) slot.classList.add('selected');
    slot.setAttribute('aria-label', `${item.name}. ${item.hint}`);
    slot.innerHTML = `${item.icon}<span class="inventory-name">${item.name}</span>`;
    slot.addEventListener('click', () => selectInventoryItem(item.id));
    inventorySlots.appendChild(slot);
  }
  const held = ITEMS.find((item) => item.id === state.selectedItem);
  inventoryHint.textContent = held
    ? `Holding: ${held.name} \u2014 ${held.hint}`
    : 'Click an item to hold it, then click something in the room.';
}

function renderWin() {
  winGlow.hidden = !state.won;
  lightBeam.hidden = !state.won;
  winPanel.hidden = !state.won;
  if (state.won) {
    winMessage.textContent = WIN_TEXT;
    sounds.winArpeggio();
  }
  document.querySelectorAll('.hotspot').forEach((button) => {
    button.classList.toggle('won', state.won);
  });
}

function render() {
  renderDialogue();
  renderInventory();
  refreshHotspotLabels(hotspotButtons, state);
  renderWin();
}

function selectInventoryItem(itemId) {
  state.selectedItem = itemId;
  sounds.blip();
  renderInventory();
}

function activateHotspotById(hotspotId) {
  activateHotspot(state, hotspotId, render, sounds);
  render();
}

function restartGame() {
  resetGameState(state);
  sounds.muted = state.muted;
  openingLine(state, render);
  render();
}

function toggleMute() {
  state.muted = !state.muted;
  sounds.muted = state.muted;
  muteButton.textContent = state.muted ? 'Sound: Off (M)' : 'Sound: On (M)';
  muteButton.setAttribute('aria-pressed', String(state.muted));
}

const hotspotButtons = buildHotspotButtons(sceneElement, state, (hotspotId) => {
  activateHotspotById(hotspotId);
});

playAgainButton.addEventListener('click', restartGame);
restartButton.addEventListener('click', restartGame);
muteButton.addEventListener('click', toggleMute);

document.addEventListener('keydown', (event) => {
  if (event.key === '1') selectInventoryItem('key');
  else if (event.key === '2') selectInventoryItem('oil');
  else if (event.key === 'm' || event.key === 'M') toggleMute();
  else if (event.key === 'r' || event.key === 'R') restartGame();
});

const api = {
  openingLine: () => {
    openingLine(state, render);
    render();
  },
  selectInventoryItem: (itemId) => {
    state.selectedItem = itemId;
    renderInventory();
  },
  activateHotspot: (hotspotId) => {
    activateHotspot(state, hotspotId, render, sounds);
    render();
  },
};

openingLine(state, render);
render();
stageScreenshotShot(api);
render();
