import { describe, expect, it } from 'vitest';
import {
  DEFAULT_PROGRESS,
  canOpenFinalGate,
  chooseRoute,
  unlockArchive,
  unlockFinalGate,
  unlockMemories,
  validateArchiveLogin,
  validateFinalTrigger,
  validateMemoryPassword,
} from './progress';

describe('档案站进度规则', () => {
  it('只接受虚构档案凭据', () => {
    expect(validateArchiveLogin('archive_07', 'FRAME07')).toBe(true);
    expect(validateArchiveLogin('archive_07', 'frame07')).toBe(false);
  });

  it('在记忆解锁前不开放终章关卡', () => {
    expect(canOpenFinalGate(DEFAULT_PROGRESS)).toBe(false);
    expect(canOpenFinalGate(unlockMemories(unlockArchive(DEFAULT_PROGRESS)))).toBe(true);
  });

  it('只在记忆解锁后接受准确的最终触发词', () => {
    const progress = unlockMemories(unlockArchive(DEFAULT_PROGRESS));
    expect(validateFinalTrigger(progress, 'KEEP_FRAME_0')).toBe(true);
    expect(validateFinalTrigger(progress, 'KEEP FRAME 0')).toBe(false);
    expect(unlockFinalGate(progress).finalGateUnlocked).toBe(true);
  });

  it('只有终章解锁后才会锁定所选路线', () => {
    const ready = unlockFinalGate(unlockMemories(unlockArchive(DEFAULT_PROGRESS)));
    const selected = chooseRoute(ready, 'reset');

    expect(chooseRoute(DEFAULT_PROGRESS, 'reset')).toEqual(DEFAULT_PROGRESS);
    expect(selected.route).toBe('reset');
    expect(chooseRoute(selected, 'complete').route).toBe('reset');
  });

  it('只接受完整的记忆口令', () => {
    expect(validateMemoryPassword('空白不是错误')).toBe(true);
    expect(validateMemoryPassword('空白不是 错误')).toBe(false);
  });
});
