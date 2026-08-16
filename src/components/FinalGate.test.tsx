import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FinalGate from './FinalGate';

describe('最终触发词关卡', () => {
  it('在记忆档案尚未开放时不显示输入框', () => {
    render(<FinalGate memoriesUnlocked={false} onFinalUnlocked={vi.fn()} />);

    expect(screen.getByText('记忆档案尚未开放。')).toBeVisible();
    expect(screen.queryByLabelText('最终触发词')).not.toBeInTheDocument();
  });

  it('只接受准确的最终触发词', async () => {
    const user = userEvent.setup();
    const onFinalUnlocked = vi.fn();
    render(<FinalGate memoriesUnlocked onFinalUnlocked={onFinalUnlocked} />);

    await user.type(screen.getByLabelText('最终触发词'), 'KEEP FRAME 0');
    await user.click(screen.getByRole('button', { name: '校验最终触发词' }));
    expect(screen.getByText('档案拒绝此触发词。')).toBeVisible();
    expect(onFinalUnlocked).not.toHaveBeenCalled();

    await user.clear(screen.getByLabelText('最终触发词'));
    await user.type(screen.getByLabelText('最终触发词'), 'KEEP_FRAME_0');
    await user.click(screen.getByRole('button', { name: '校验最终触发词' }));
    expect(onFinalUnlocked).toHaveBeenCalledOnce();
  });
});
