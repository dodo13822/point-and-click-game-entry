// Dialogue: who is speaking and what they say. Maren remembers what the
// player has done, so her talk changes once the wick is fitted and once the
// lamp burns. Narration lines come from Wren, the apprentice.
import {
  MAREN_LINES,
  MAREN_AFTER_WICK,
  MAREN_AFTER_WIN,
} from './config.js';

export function showDialogueLine(state, speaker, text, render) {
  state.dialogueSpeaker = speaker;
  state.dialogueText = text;
  render(state);
}

export function showNarration(state, text, render) {
  showDialogueLine(state, 'Wren', text, render);
}

export function talkToMaren(state, render) {
  if (state.won) {
    showDialogueLine(state, 'Maren', MAREN_AFTER_WIN, render);
    return;
  }
  if (state.wickFitted) {
    showDialogueLine(state, 'Maren', MAREN_AFTER_WICK, render);
    return;
  }
  const line = MAREN_LINES[state.marenLineIndex % MAREN_LINES.length];
  state.marenLineIndex += 1;
  showDialogueLine(state, 'Maren', line, render);
}

export function openingLine(state, render) {
  state.marenLineIndex = 1;
  showDialogueLine(state, 'Maren', MAREN_LINES[0], render);
}
