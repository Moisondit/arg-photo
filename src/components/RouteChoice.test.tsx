import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import RouteChoice from './RouteChoice';

describe('终章路线选择', () => {
  it('从保持空白卡片开启复位路线', async () => {
    const user = userEvent.setup();
    const onRouteChosen = vi.fn();
    render(<RouteChoice onRouteChosen={onRouteChosen} onReturn={vi.fn()} />);

    await user.click(screen.getByRole('button', { name: '保持空白' }));
    expect(onRouteChosen).toHaveBeenCalledWith('reset');
  });

  it('从继续补全卡片开启补全路线', async () => {
    const user = userEvent.setup();
    const onRouteChosen = vi.fn();
    render(<RouteChoice onRouteChosen={onRouteChosen} onReturn={vi.fn()} />);

    await user.click(screen.getByRole('button', { name: '继续补全' }));
    expect(onRouteChosen).toHaveBeenCalledWith('complete');
  });
});
