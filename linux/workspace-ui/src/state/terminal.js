const storageKey = 'workspace-terminal-preference';
const defaultPreference = { open: null, wide: false };

export function readTerminalPreference(storage = () => globalThis.localStorage) {
  try {
    const preference = JSON.parse(storage().getItem(storageKey));
    return {
      open: typeof preference?.open === 'boolean' ? preference.open : defaultPreference.open,
      wide: preference?.wide === true,
    };
  } catch {
    return { ...defaultPreference };
  }
}

export function writeTerminalPreference(preference, storage = () => globalThis.localStorage) {
  try {
    storage().setItem(storageKey, JSON.stringify(preference));
  } catch {
    // Preferences still work for the current page when storage is unavailable.
  }
}

export function resolveTerminalOpen(preference, hasLiveTerminal) {
  return preference.open ?? hasLiveTerminal;
}

export function toggleTerminalWide(preference) {
  return { ...preference, wide: !preference.wide };
}

export function isTerminalId(value) {
  return typeof value === 'string' && value.length === 16 && /^web-[a-f0-9]{12}$/.test(value);
}

export function terminalReducer(state, action) {
  switch (action.type) {
    case 'open':
      return state.status === 'idle' ? { status: 'loading' } : state;
    case 'retry':
      return state.status === 'error' ? { status: 'loading' } : state;
    case 'created':
      if (state.status !== 'loading') return state;
      return isTerminalId(action.terminalId)
        ? { status: 'ready', url: `/terminal/${action.terminalId}/` }
        : { status: 'error', message: 'The workspace server returned an unexpected response.' };
    case 'failed':
      if (state.status !== 'loading') return state;
      if (action.error?.status === 404) return { status: 'disabled' };
      return { status: 'error', message: action.error?.message || 'Could not open the terminal.' };
    default:
      return state;
  }
}
