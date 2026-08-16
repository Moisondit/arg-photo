import type { Progress, Route } from './types';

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
