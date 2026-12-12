import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { LoginPage } from './LoginPage';

describe('LoginPage', () => {
  it('renders username, password, visibility toggle, and sign-in controls without initial errors', () => {
    render(<LoginPage />);

    expect(
      screen.getByRole('heading', { name: /sign in/i }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/username/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^password$/i)).toHaveAttribute(
      'type',
      'password',
    );
    expect(
      screen.getByRole('button', { name: /show password/i }),
    ).toHaveAttribute('aria-pressed', 'false');
    expect(
      screen.getByRole('button', { name: /sign in/i }),
    ).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('validates fields on blur and clears errors as valid input is entered', async () => {
    const user = userEvent.setup();
    render(<LoginPage />);

    const usernameInput = screen.getByLabelText(/username/i);
    await user.click(usernameInput);
    await user.tab();

    expect(screen.getByText('Username is required.')).toBeInTheDocument();
    expect(usernameInput).toHaveAttribute('aria-invalid', 'true');

    await user.type(usernameInput, 'pratham');

    expect(
      screen.queryByText('Username is required.'),
    ).not.toBeInTheDocument();
    expect(usernameInput).toHaveAttribute('aria-invalid', 'false');
  });

  it('shows validation errors and focuses the first invalid field on submit', async () => {
    const user = userEvent.setup();
    const onValidatedSubmit = vi.fn();
    render(<LoginPage onValidatedSubmit={onValidatedSubmit} />);

    const usernameInput = screen.getByLabelText(/username/i);
    const passwordInput = screen.getByLabelText(/^password$/i);
    const submitButton = screen.getByRole('button', { name: /sign in/i });

    await user.click(submitButton);

    expect(onValidatedSubmit).not.toHaveBeenCalled();
    expect(screen.getByText('Username is required.')).toBeInTheDocument();
    expect(screen.getByText('Password is required.')).toBeInTheDocument();
    expect(usernameInput).toHaveFocus();

    await user.type(usernameInput, 'pratham');
    await user.click(submitButton);

    expect(onValidatedSubmit).not.toHaveBeenCalled();
    expect(passwordInput).toHaveFocus();
  });

  it('toggles password visibility accessibly', async () => {
    const user = userEvent.setup();
    render(<LoginPage />);

    const passwordInput = screen.getByLabelText(/^password$/i);
    const toggleButton = screen.getByRole('button', { name: /show password/i });

    await user.click(toggleButton);
    expect(passwordInput).toHaveAttribute('type', 'text');
    expect(
      screen.getByRole('button', { name: /hide password/i }),
    ).toHaveAttribute('aria-pressed', 'true');

    await user.click(screen.getByRole('button', { name: /hide password/i }));
    expect(passwordInput).toHaveAttribute('type', 'password');
  });

  it('shows error banner for invalid credentials and clears it on edit', async () => {
    const user = userEvent.setup();
    const onValidatedSubmit = vi.fn();
    render(<LoginPage onValidatedSubmit={onValidatedSubmit} />);

    await user.type(screen.getByLabelText(/username/i), 'pratham');
    await user.type(screen.getByLabelText(/^password$/i), 'wrongpass');
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    expect(onValidatedSubmit).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toHaveTextContent(
      /invalid username or password/i,
    );

    await user.type(screen.getByLabelText(/^password$/i), '1');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('calls onValidatedSubmit with trimmed username, displays Login Successful outside input-wrapper, and clears banner on edit', async () => {
    const user = userEvent.setup();
    const onValidatedSubmit = vi.fn();
    render(<LoginPage onValidatedSubmit={onValidatedSubmit} />);

    const usernameInput = screen.getByLabelText(/username/i);
    const passwordInput = screen.getByLabelText(/^password$/i);

    await user.type(usernameInput, '  pratham  ');
    await user.type(passwordInput, 'prathampai');
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    expect(onValidatedSubmit).toHaveBeenCalledTimes(1);
    expect(onValidatedSubmit).toHaveBeenCalledWith({
      username: 'pratham',
      password: 'prathampai',
    });

    const statusBanner = screen.getByRole('status');
    expect(statusBanner).toHaveTextContent(/login successful/i);
    expect(statusBanner.closest('.input-wrapper')).toBeNull();

    await user.type(usernameInput, '2');
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
});
