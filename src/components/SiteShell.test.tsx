import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import {
  DEFAULT_PROGRESS,
  loadProgress,
  saveProgress,
} from '../game/progress';

describe('档案站外壳与本地进度', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('缺少或损坏的本地存档会回退到游客状态', () => {
    expect(loadProgress()).toEqual(DEFAULT_PROGRESS);

    localStorage.setItem('blank-frame-archive-progress', '{not-json');
    expect(loadProgress()).toEqual(DEFAULT_PROGRESS);
  });

  it('会完整读取此前保存的有效进度', () => {
    const progress = {
      archiveUnlocked: true,
      memoriesUnlocked: true,
      finalGateUnlocked: false,
      route: null,
    } as const;

    saveProgress(progress);

    expect(loadProgress()).toEqual(progress);
  });

  it('显示档案标题，并能从已解锁状态重置为游客状态', async () => {
    const user = userEvent.setup();
    saveProgress({
      archiveUnlocked: true,
      memoriesUnlocked: false,
      finalGateUnlocked: false,
      route: null,
    });

    render(<App />);

    expect(screen.getByRole('heading', { name: '留白修复所 / 修复档案' })).toBeVisible();
    expect(screen.getByRole('status')).toHaveTextContent('完整档案');

    await user.click(screen.getByRole('button', { name: '从头查看档案' }));

    expect(screen.getByRole('status')).toHaveTextContent('公开档案');
    expect(loadProgress()).toEqual(DEFAULT_PROGRESS);
  });

  it('在应用内验证档案凭据后进入完整档案阶段', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText('档案用户名'), 'archive_07');
    await user.type(screen.getByLabelText('档案密码'), 'FRAME07');
    await user.click(screen.getByRole('button', { name: '进入完整档案' }));

    expect(screen.getByRole('status')).toHaveTextContent('完整档案');
    expect(loadProgress().archiveUnlocked).toBe(true);
  });
});
