import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import MemoryLock from './MemoryLock';

describe('记忆口令', () => {
  it('通过三种不同交互显现记忆碎片', async () => {
    const user = userEvent.setup();
    render(<MemoryLock onMemoriesUnlocked={vi.fn()} />);

    fireEvent.change(screen.getByRole('slider', { name: '修复前后对齐' }), { target: { value: 50 } });
    expect(screen.getByText('空白')).toBeVisible();

    await user.click(screen.getByRole('button', { name: '查看发送时版本' }));
    expect(screen.getByText('不是')).toBeVisible();

    await user.click(screen.getByRole('button', { name: '恢复第 1 条' }));
    await user.click(screen.getByRole('button', { name: '恢复第 2 条' }));
    await user.click(screen.getByRole('button', { name: '恢复第 3 条' }));
    expect(screen.getByText('错误')).toBeVisible();
  });

  it('只接受完整的记忆口令', async () => {
    const user = userEvent.setup();
    const onMemoriesUnlocked = vi.fn();
    render(<MemoryLock onMemoriesUnlocked={onMemoriesUnlocked} />);

    await user.type(screen.getByLabelText('记忆口令'), '空白不是 错误');
    await user.click(screen.getByRole('button', { name: '校验记忆口令' }));
    expect(screen.getByText('档案拒绝此口令。')).toBeVisible();
    expect(onMemoriesUnlocked).not.toHaveBeenCalled();

    await user.clear(screen.getByLabelText('记忆口令'));
    await user.type(screen.getByLabelText('记忆口令'), '空白不是错误');
    await user.click(screen.getByRole('button', { name: '校验记忆口令' }));
    expect(onMemoriesUnlocked).toHaveBeenCalledOnce();
  });
});
