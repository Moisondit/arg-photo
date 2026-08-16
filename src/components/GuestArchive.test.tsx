import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import GuestArchive from './GuestArchive';

describe('游客档案', () => {
  it('在输入准确聊天暗号后返回编码档案线索', async () => {
    const user = userEvent.setup();
    render(<GuestArchive onArchiveUnlocked={vi.fn()} />);

    await user.type(screen.getByLabelText('输入记录'), '不要导出原片');
    await user.click(screen.getByRole('button', { name: '发送' }));

    expect(screen.getByText('UVZBSEkwNw==')).toBeVisible();
  });

  it('只用准确的虚构凭据解锁档案', async () => {
    const user = userEvent.setup();
    const onArchiveUnlocked = vi.fn();
    render(<GuestArchive onArchiveUnlocked={onArchiveUnlocked} />);

    await user.type(screen.getByLabelText('档案用户名'), 'archive_07');
    await user.type(screen.getByLabelText('档案密码'), 'wrong');
    await user.click(screen.getByRole('button', { name: '进入完整档案' }));

    expect(onArchiveUnlocked).not.toHaveBeenCalled();
    expect(screen.getByText('凭据无法验证。请检查档案编号。')).toBeVisible();

    await user.clear(screen.getByLabelText('档案密码'));
    await user.type(screen.getByLabelText('档案密码'), 'FRAME07');
    await user.click(screen.getByRole('button', { name: '进入完整档案' }));

    expect(onArchiveUnlocked).toHaveBeenCalledOnce();
  });
});
