import type { Progress, Route } from './types';

const STORAGE_KEY = 'blank-frame-archive-progress';

export const DEFAULT_PROGRESS: Progress = {
  archiveUnlocked: false,
  memoriesUnlocked: false,
  finalGateUnlocked: false,
  route: null,
};

export function validateArchiveLogin(username: string, password: string): boolean {
  return username === 'archive_07' && password === 'FRAME07';
}

export function validateMemoryPassword(password: string): boolean {
  return password === '空白不是错误';
}

export function unlockArchive(progress: Progress): Progress {
  return { ...progress, archiveUnlocked: true };
}

export function unlockMemories(progress: Progress): Progress {
  if (!progress.archiveUnlocked) {
    return progress;
  }

  return { ...progress, memoriesUnlocked: true };
}

export function canOpenFinalGate(progress: Progress): boolean {
  return progress.archiveUnlocked && progress.memoriesUnlocked;
}

export function validateFinalTrigger(progress: Progress, trigger: string): boolean {
  return canOpenFinalGate(progress) && trigger === 'KEEP_FRAME_0';
}

export function unlockFinalGate(progress: Progress): Progress {
  if (!canOpenFinalGate(progress)) {
    return progress;
  }

  return { ...progress, finalGateUnlocked: true };
}

export function chooseRoute(progress: Progress, route: Route): Progress {
  if (!progress.finalGateUnlocked || progress.route !== null) {
    return progress;
  }

  return { ...progress, route };
}

function isProgress(value: unknown): value is Progress {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  const routeIsValid = candidate.route === null || candidate.route === 'reset' || candidate.route === 'complete';

  return (
    typeof candidate.archiveUnlocked === 'boolean' &&
    typeof candidate.memoriesUnlocked === 'boolean' &&
    typeof candidate.finalGateUnlocked === 'boolean' &&
    routeIsValid
  );
}

export function loadProgress(): Progress {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (stored === null) {
    return DEFAULT_PROGRESS;
  }

  try {
    const parsed: unknown = JSON.parse(stored);
    return isProgress(parsed) ? parsed : DEFAULT_PROGRESS;
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: Progress): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function clearProgress(): void {
  localStorage.removeItem(STORAGE_KEY);
}
