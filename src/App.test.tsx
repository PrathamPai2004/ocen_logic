import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { AppRoutes } from './App';

describe('App navigation and CRM workflow', () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  async function loginToWorkspace() {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/login']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    await user.type(screen.getByLabelText(/username/i), 'pratham');
    await user.type(screen.getByLabelText(/^password$/i), 'prathampai');
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    expect(screen.getByRole('status')).toHaveTextContent(/login successful/i);

    await screen.findByRole('heading', { name: /activate your subscription/i });
    await user.click(screen.getByRole('button', { name: /pay rs 499/i }));
    expect(screen.getByRole('status')).toHaveTextContent(/payment successful/i);

    await screen.findByRole('heading', { name: /^accounts$/i });
    return user;
  }

  it('requires dummy subscription payment after login before accessing the dashboard', async () => {
    const user = userEvent.setup();
    sessionStorage.setItem(
      'ocen_logic_auth_user',
      JSON.stringify({ username: 'pratham', role: 'Admin', hasPaid: false }),
    );

    render(
      <MemoryRouter initialEntries={['/accounts']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    // Direct access to /accounts before payment redirects to /payment
    expect(
      await screen.findByRole('heading', { name: /activate your subscription/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/per user: ocen logic subscription/i),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('complementary', { name: /primary sidebar/i }),
    ).not.toBeInTheDocument();

    // Seat stepper updates total from Rs 499 to Rs 998
    await user.click(screen.getByRole('button', { name: /increase users/i }));
    expect(
      screen.getByRole('button', { name: /pay rs 998/i }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /card/i }));
    expect(screen.getByLabelText(/card number/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /pay rs 998/i }));
    expect(screen.getByRole('status')).toHaveTextContent(/payment successful/i);

    expect(
      await screen.findByRole('heading', { name: /^accounts$/i }),
    ).toBeInTheDocument();
  });

  it('redirects to Accounts after login with Accounts, Contacts, and Deals in the left sidebar', async () => {
    const user = await loginToWorkspace();

    const sidebar = screen.getByRole('complementary', {
      name: /primary sidebar/i,
    });
    expect(sidebar).toHaveTextContent('Accounts');
    expect(sidebar).toHaveTextContent('Contacts');
    expect(sidebar).toHaveTextContent('Deals');
    expect(sidebar).toHaveTextContent('Deals Database');
    expect(sidebar).toHaveTextContent('Deals Kanban');
    expect(sidebar).toHaveTextContent('Deals Tasks');
    expect(
      within(screen.getByRole('main')).getByRole('link', {
        name: /create account/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/no accounts available yet\./i)).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /contacts/i }));
    expect(
      await screen.findByRole('heading', { name: /^contacts$/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/no contacts available yet\./i)).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /deals database/i }));
    expect(
      await screen.findByRole('heading', { name: /^deals database$/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/no deals available yet\./i)).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /deals kanban/i }));
    expect(
      await screen.findByRole('heading', { name: /^deals kanban$/i }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/no deals in this stage/i)).toHaveLength(5);

    await user.click(screen.getByRole('link', { name: /deals tasks/i }));
    expect(
      await screen.findByRole('heading', { name: /^deals tasks$/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/no deal tasks available yet\./i),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /sign out/i }));
    expect(
      await screen.findByRole('heading', { name: /sign in/i }),
    ).toBeInTheDocument();
  });

  it('opens Sync Ledger story/manual view from the sidebar button and steps through setup', async () => {
    const user = await loginToWorkspace();

    await user.click(screen.getByRole('button', { name: /sync ledger/i }));
    expect(
      await screen.findByRole('heading', { name: /^sync ledger$/i }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', { name: /step 1: install tallysync\.exe/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/open the tallysync/i)).toBeInTheDocument();
    expect(
      screen.getByText(
        /create account in tallysync and obtain the credentials/i,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/login with the credentials/i),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /click here/i }));
    expect(screen.getByRole('status')).toHaveTextContent(/tallysync\.exe/i);

    await user.click(screen.getByRole('button', { name: /next step/i }));
    expect(
      screen.getByRole('heading', { name: /step 2: open the tallysync/i }),
    ).toBeInTheDocument();
  });

  it('opens Create New Account, validates required fields, and adds a new account + contact', async () => {
    const user = await loginToWorkspace();

    await user.click(
      within(screen.getByRole('main')).getByRole('link', {
        name: /create account/i,
      }),
    );

    expect(
      await screen.findByRole('heading', { name: /create new account/i }),
    ).toBeInTheDocument();

    for (const heading of [
      'ACCOUNT DETAILS',
      'CUSTOMER BASIC DETAILS',
      'CUSTOMER BUSINESS DETAILS',
      'ADDRESS INFORMATION OF BUSINESS PREMISE',
      'ADDRESS INFORMATION OF RESIDENCE - APPLICANT',
      'ADDRESS INFORMATION OF RESIDENCE - CO APPLICANT',
      'REFERENCES FROM CUSTOMER',
    ]) {
      expect(screen.getByRole('heading', { name: heading })).toBeInTheDocument();
    }

    // Submit empty to confirm required validation feedback
    await user.click(screen.getByRole('button', { name: /create account/i }));
    expect(
      screen.getByText(/please complete the required fields highlighted below/i),
    ).toBeInTheDocument();

    // Fill required fields across all sections
    fireEvent.change(screen.getByLabelText(/account name/i), {
      target: { value: 'Horizon Marine Tech' },
    });
    fireEvent.change(screen.getByLabelText(/call back date\/ time/i), {
      target: { value: '2026-12-15T11:00' },
    });
    fireEvent.change(screen.getByLabelText(/account owner/i), {
      target: { value: 'Pratham' },
    });
    fireEvent.change(screen.getByLabelText(/^source\*?$/i), {
      target: { value: 'Anchor Referral' },
    });
    fireEvent.change(screen.getByLabelText(/source type/i), {
      target: { value: 'Distributor' },
    });
    fireEvent.change(screen.getByLabelText(/business status/i), {
      target: { value: 'Active' },
    });
    fireEvent.change(screen.getByLabelText(/source date/i), {
      target: { value: '2026-12-10' },
    });

    fireEvent.change(screen.getByLabelText(/first name/i), {
      target: { value: 'Aarav' },
    });
    fireEvent.change(screen.getByLabelText(/last name/i), {
      target: { value: 'Mehta' },
    });
    fireEvent.change(screen.getByLabelText(/phone no/i), {
      target: { value: '9876543210' },
    });
    fireEvent.change(screen.getAllByLabelText(/^email\*?$/i)[0], {
      target: { value: 'aarav@horizonmarine.in' },
    });
    fireEvent.change(screen.getByLabelText(/profile type/i), {
      target: { value: 'Proprietor' },
    });

    fireEvent.change(screen.getByLabelText(/type of business/i), {
      target: { value: 'CPD' },
    });
    fireEvent.change(screen.getByLabelText(/division/i), {
      target: { value: 'Working Capital' },
    });
    fireEvent.change(screen.getByLabelText(/^pan\*?$/i), {
      target: { value: 'ABCDE1234F' },
    });

    const cityInputs = screen.getAllByLabelText(/^city\*?$/i);
    fireEvent.change(cityInputs[0], { target: { value: 'Mumbai' } });
    const stateInputs = screen.getAllByLabelText(/^state\*?$/i);
    fireEvent.change(stateInputs[0], { target: { value: 'Maharashtra' } });
    const pincodeInputs = screen.getAllByLabelText(/^pincode\*?$/i);
    fireEvent.change(pincodeInputs[0], { target: { value: '400001' } });

    await user.click(screen.getByRole('button', { name: /create account/i }));

    expect(
      await screen.findByRole('heading', { name: /^accounts$/i }),
    ).toBeInTheDocument();
    expect(screen.getByText('Horizon Marine Tech')).toBeInTheDocument();

    // Verify primary contact was also added to Contacts
    await user.click(screen.getByRole('link', { name: /contacts/i }));
    expect(
      await screen.findByRole('heading', { name: /^contacts$/i }),
    ).toBeInTheDocument();
    expect(screen.getByText('Aarav Mehta')).toBeInTheDocument();
  });
});
