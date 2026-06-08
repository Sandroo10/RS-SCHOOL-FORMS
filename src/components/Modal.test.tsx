import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Modal } from './Modal';

describe('Modal', () => {
  it('renders with dialog semantics and closes on ESC', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    render(
      <Modal title="Example modal" onClose={onClose}>
        <button type="button">Inside</button>
      </Modal>
    );

    expect(screen.getByRole('dialog')).toHaveAccessibleName('Example modal');

    await user.keyboard('{Escape}');

    expect(onClose).toHaveBeenCalled();
  });

  it('closes when clicking outside the dialog', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    render(
      <Modal title="Outside click modal" onClose={onClose}>
        <button type="button">Inside</button>
      </Modal>
    );

    await user.click(screen.getByRole('dialog').parentElement!);

    expect(onClose).toHaveBeenCalled();
  });
});
