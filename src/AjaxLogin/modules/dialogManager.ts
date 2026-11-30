/**
 * Lightweight replacement for the former `OO.ui.WindowManager`.
 *
 * Each Vue-backed dialog registers a `closer` that unmounts it (and resolves any pending promise with
 * a cancel value). `clearWindows` dismisses every currently open dialog, mirroring
 * `OO.ui.WindowManager#clearWindows`.
 */
const closers = new Set<() => void>();

const registerCloser = (closer: () => void): void => {
	closers.add(closer);
};

const unregisterCloser = (closer: () => void): void => {
	closers.delete(closer);
};

const clearWindows = (): void => {
	for (const closer of [...closers]) {
		closer();
	}
	closers.clear();
};

export {clearWindows, registerCloser, unregisterCloser};
