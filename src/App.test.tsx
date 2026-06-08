import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App';
import { createImageFile } from './test-utils/files';

async function fillCommonFields(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText('Name'), 'Alice');
  await user.type(screen.getByLabelText('Age'), '25');
  await user.type(screen.getByLabelText('Email'), 'alice@example.com');
  await user.selectOptions(screen.getByLabelText('Gender'), 'Female');
  await user.type(screen.getByLabelText('Country'), 'Georgia');
  await user.upload(screen.getByLabelText('Image'), createImageFile());
  await user.type(screen.getByLabelText('Password'), 'Aa1!');
  await user.type(screen.getByLabelText('Confirm password'), 'Aa1!');
  await user.click(screen.getByLabelText('Accept Terms and Conditions'));
}

describe('App forms', () => {
  it('submits uncontrolled form, closes modal, and displays submitted data', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(
      screen.getByRole('button', { name: 'Open uncontrolled form' })
    );
    await fillCommonFields(user);
    await user.click(
      screen.getByRole('button', { name: 'Submit uncontrolled form' })
    );

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(screen.getByText('Uncontrolled')).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: 'Alice' }).getAttribute('src')
    ).toContain('data:image/png;base64');
  });

  it('validates uncontrolled form only after submit', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(
      screen.getByRole('button', { name: 'Open uncontrolled form' })
    );

    expect(
      screen.queryByText('Name must start with an uppercase letter.')
    ).not.toBeInTheDocument();

    await user.click(
      screen.getByRole('button', { name: 'Submit uncontrolled form' })
    );

    expect(screen.getByText('Name is required.')).toBeInTheDocument();
  });

  it('submits React Hook Form and disables submit during live validation errors', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(
      screen.getByRole('button', { name: 'Open React Hook Form' })
    );

    expect(
      screen.getByRole('button', { name: 'Submit React Hook Form' })
    ).toBeDisabled();

    await fillCommonFields(user);

    await waitFor(() => {
      expect(
        screen.getByRole('button', { name: 'Submit React Hook Form' })
      ).toBeEnabled();
    });

    await user.click(
      screen.getByRole('button', { name: 'Submit React Hook Form' })
    );

    expect(await screen.findByText('React Hook Form')).toBeInTheDocument();
  });

  it('shows password strength while typing', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(
      screen.getByRole('button', { name: 'Open React Hook Form' })
    );
    await user.type(screen.getByLabelText('Password'), 'Aa1!');

    expect(screen.getByText('1 number')).toHaveClass('complete');
    expect(screen.getByText('1 uppercase')).toHaveClass('complete');
    expect(screen.getByText('1 lowercase')).toHaveClass('complete');
    expect(screen.getByText('1 special character')).toHaveClass('complete');
  });
});
