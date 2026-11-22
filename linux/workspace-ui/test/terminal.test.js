import assert from 'node:assert/strict';
import test from 'node:test';
import {
  isTerminalId, readTerminalPreference, resolveTerminalOpen, terminalReducer, toggleTerminalWide, writeTerminalPreference,
} from '../src/state/terminal.js';

const idle = { status: 'idle' };
const validId = 'web-012345abcdef';

test('terminal preferences round-trip explicit open and wide choices', () => {
  const values = new Map();
  const storage = () => ({
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  });

  assert.deepEqual(readTerminalPreference(storage), { open: null, wide: false });
  writeTerminalPreference({ open: false, wide: true }, storage);
  assert.deepEqual([...values.values()].map(JSON.parse), [{ open: false, wide: true }]);
  assert.deepEqual(readTerminalPreference(storage), { open: false, wide: true });
  writeTerminalPreference({ open: true, wide: false }, storage);
  assert.deepEqual(readTerminalPreference(storage), { open: true, wide: false });
});

test('terminal preferences tolerate invalid data and unavailable storage', () => {
  const read = (value) => readTerminalPreference(() => ({ getItem: () => value }));
  assert.deepEqual(read('invalid json'), { open: null, wide: false });
  assert.deepEqual(read('{"open":"false","wide":true}'), { open: null, wide: true });
  assert.deepEqual(read('{"open":false,"wide":1}'), { open: false, wide: false });

  const blockedStorage = () => { throw new Error('Storage is blocked'); };
  assert.deepEqual(readTerminalPreference(blockedStorage), { open: null, wide: false });
  assert.doesNotThrow(() => writeTerminalPreference({ open: true, wide: true }, blockedStorage));
  assert.doesNotThrow(() => writeTerminalPreference({ open: true, wide: true }, () => ({
    setItem() { throw new Error('Storage is full'); },
  })));
});

test('an explicit choice takes precedence over the live terminal default', () => {
  const preference = readTerminalPreference(() => ({ getItem: () => null }));
  assert.equal(resolveTerminalOpen(preference, false), false);
  assert.equal(resolveTerminalOpen(preference, true), true);
  assert.equal(resolveTerminalOpen({ ...preference, open: false }, true), false);
  assert.equal(resolveTerminalOpen({ ...preference, open: true }, false), true);
});

test('toggling width preserves the open choice and can restore the normal width', () => {
  const preference = { open: true, wide: false };
  const wide = toggleTerminalWide(preference);
  assert.deepEqual(wide, { open: true, wide: true });
  assert.deepEqual(toggleTerminalWide(wide), preference);
  assert.equal(preference.wide, false);
});

test('terminal IDs require the exact lowercase web session format', () => {
  assert.equal(isTerminalId(validId), true);
  for (const id of [
    null, undefined, [validId], 'WEB-012345abcdef', 'web-012345abcde', 'web-012345abcdefg',
    'web-012345abcdeF', '/terminal/web-012345abcdef/', validId + '\n',
  ]) {
    assert.equal(isTerminalId(id), false, String(id));
  }
});

test('opening requests a terminal once and reopening retains the same frame', () => {
  const loading = terminalReducer(idle, { type: 'open' });
  assert.deepEqual(loading, { status: 'loading' });
  assert.equal(terminalReducer(loading, { type: 'open' }), loading);
  const ready = terminalReducer(loading, { type: 'created', terminalId: validId });
  assert.deepEqual(ready, { status: 'ready', url: `/terminal/${validId}/` });
  assert.equal(terminalReducer(ready, { type: 'open' }), ready);
  assert.equal(terminalReducer(ready, { type: 'failed', error: { status: 404 } }), ready);
});

test('a disabled terminal stays disabled and other failures permit an explicit retry', () => {
  const loading = terminalReducer(idle, { type: 'open' });
  const disabled = terminalReducer(loading, { type: 'failed', error: { status: 404 } });
  assert.deepEqual(disabled, { status: 'disabled' });
  assert.equal(terminalReducer(disabled, { type: 'open' }), disabled);
  assert.equal(terminalReducer(disabled, { type: 'retry' }), disabled);
  const error = terminalReducer(loading, { type: 'failed', error: new Error('Could not reach the workspace server.') });
  assert.deepEqual(error, { status: 'error', message: 'Could not reach the workspace server.' });
  assert.equal(terminalReducer(error, { type: 'open' }), error);
  assert.deepEqual(terminalReducer(error, { type: 'retry' }), loading);
});

test('an idle terminal ignores results and an invalid response never produces a frame URL', () => {
  assert.equal(terminalReducer(idle, { type: 'created', terminalId: validId }), idle);
  const loading = terminalReducer(idle, { type: 'open' });
  const invalid = terminalReducer(loading, { type: 'created', terminalId: 'web-012345abcdef#fragment' });
  assert.deepEqual(invalid, { status: 'error', message: 'The workspace server returned an unexpected response.' });
});
