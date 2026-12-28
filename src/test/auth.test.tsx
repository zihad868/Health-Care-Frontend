import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { LoginPage } from '@/pages/auth/LoginPage';
import { RegisterPage } from '@/pages/auth/RegisterPage';

vi.mock('@/services/auth.service', () => ({
  authService: {
    login: vi.fn().mockResolvedValue({
      success: true,
      data: {
        user: { id: '1', firstName: 'Admin', lastName: 'User', role: 'ADMIN', email: 'admin@test.com' },
        accessToken: 'token-123',
      },
    }),
    register: vi.fn().mockResolvedValue({
      success: true,
      data: {
        user: { id: '2', firstName: 'John', lastName: 'Doe', role: 'PATIENT', email: 'john@test.com' },
        accessToken: 'token-456',
      },
    }),
  },
}));

describe('Authentication Forms', () => {
  it('shows validation errors on empty login submit', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );

    await user.click(screen.getByRole('button', { name: /sign in/i }));
    await waitFor(() => {
      expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
    });
  });

  it('shows password mismatch error on registration', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <RegisterPage />
      </MemoryRouter>
    );

    await user.type(screen.getByLabelText(/first name/i), 'John');
    await user.type(screen.getByLabelText(/last name/i), 'Doe');
    await user.type(screen.getByLabelText(/email address/i), 'john@example.com');
    await user.type(screen.getByLabelText(/phone number/i), '1234567890');
    await user.type(screen.getByLabelText(/date of birth/i), '1995-05-10');
    await user.type(screen.getByLabelText(/^password/i), 'password123');
    await user.type(screen.getByLabelText(/confirm password/i), 'different123');
    await user.click(screen.getByRole('button', { name: /create account/i }));

    await waitFor(() => {
      expect(screen.getByText(/passwords do not match/i)).toBeInTheDocument();
    });
  });
});

