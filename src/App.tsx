import { useEffect, useRef, useState } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useNavigate,
} from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { LoginPage } from './components/LoginPage';
import { AccountsPage } from './pages/AccountsPage';
import { ContactsPage } from './pages/ContactsPage';
import { CreateAccountPage } from './pages/CreateAccountPage';
import { DealsKanbanPage } from './pages/DealsKanbanPage';
import { DealsPage } from './pages/DealsPage';
import { DealsTasksPage } from './pages/DealsTasksPage';
import { PaymentPage } from './pages/PaymentPage';
import { SyncLedgerPage } from './pages/SyncLedgerPage';
import type { AuthUser, LoginCredentials } from './types/auth';
import type {
  AccountRecord,
  ContactRecord,
  CreateAccountFormValues,
  DealRecord,
  DealTaskRecord,
} from './types/crm';

const AUTH_STORAGE_KEY = 'ocen_logic_auth_user';
const REDIRECT_DELAY_MS = 350;

function readStoredUser(): AuthUser | null {
  try {
    const raw = sessionStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AuthUser>;
    if (typeof parsed.username === 'string' && parsed.username.trim()) {
      return {
        username: parsed.username,
        role: typeof parsed.role === 'string' ? parsed.role : 'Admin',
        hasPaid: Boolean(parsed.hasPaid),
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function AppRoutes() {
  const navigate = useNavigate();
  const [authUser, setAuthUser] = useState<AuthUser | null>(readStoredUser);
  const [accounts, setAccounts] = useState<AccountRecord[]>([]);
  const [contacts, setContacts] = useState<ContactRecord[]>([]);
  const [deals] = useState<DealRecord[]>([]);
  const [dealTasks] = useState<DealTaskRecord[]>([]);
  const redirectTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current !== null) {
        window.clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  function clearPendingRedirect() {
    if (redirectTimerRef.current !== null) {
      window.clearTimeout(redirectTimerRef.current);
      redirectTimerRef.current = null;
    }
  }

  function handleLoginSuccess(credentials: LoginCredentials) {
    clearPendingRedirect();

    const user: AuthUser = {
      username: credentials.username,
      role: 'Admin',
      hasPaid: false,
    };

    redirectTimerRef.current = window.setTimeout(() => {
      try {
        sessionStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
      } catch {
        // Ignore storage errors in restricted environments
      }
      setAuthUser(user);
      navigate('/payment', { replace: true });
    }, REDIRECT_DELAY_MS);
  }

  function handlePaymentComplete() {
    if (!authUser) return;
    clearPendingRedirect();

    const paidUser: AuthUser = {
      ...authUser,
      hasPaid: true,
    };

    redirectTimerRef.current = window.setTimeout(() => {
      try {
        sessionStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(paidUser));
      } catch {
        // Ignore storage errors in restricted environments
      }
      setAuthUser(paidUser);
      navigate('/accounts', { replace: true });
    }, REDIRECT_DELAY_MS);
  }

  function handleSignOut() {
    clearPendingRedirect();
    try {
      sessionStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // Ignore storage errors in restricted environments
    }
    setAuthUser(null);
    navigate('/login', { replace: true });
  }

  function handleCreateAccount(values: CreateAccountFormValues) {
    const nextIndex = 10421 + accounts.length;
    const customerName =
      `${values.firstName.trim()} ${values.lastName.trim()}`.trim();
    const newAccount: AccountRecord = {
      id: `ACC-${nextIndex}`,
      accountName: values.accountName.trim(),
      industry: values.typeOfBusiness,
      accountOwner: values.accountOwner,
      accountStatus: values.accountStatus,
      daysInStatus: 0,
      accountStage: values.accountStage,
      source: values.source,
      sourceType: values.sourceType,
      businessStatus: values.businessStatus,
      priorityAccount: values.priorityAccount || 'Normal',
      customerName,
      phoneNo: values.phoneNo.trim(),
      email: values.email.trim(),
      city: values.businessCity.trim(),
      state: values.businessState.trim(),
      pan: values.pan.trim().toUpperCase(),
      createdAt: new Date().toISOString().slice(0, 10),
    };

    const newContact: ContactRecord = {
      id: `CON-${201 + contacts.length}`,
      fullName: customerName,
      accountName: newAccount.accountName,
      email: newAccount.email,
      phoneNo: newAccount.phoneNo,
      profileType: values.profileType,
      preferredLanguage: values.preferredLanguageSupport || 'English',
      city: newAccount.city,
      owner: newAccount.accountOwner,
      status: values.phoneEmailStatus || 'Pending Verification',
    };

    setAccounts((prev) => [newAccount, ...prev]);
    setContacts((prev) => [newContact, ...prev]);
  }

  const authenticatedHome = authUser?.hasPaid ? '/accounts' : '/payment';

  return (
    <Routes>
      <Route
        path="/login"
        element={
          authUser ? (
            <Navigate to={authenticatedHome} replace />
          ) : (
            <LoginPage onValidatedSubmit={handleLoginSuccess} />
          )
        }
      />

      <Route
        path="/payment"
        element={
          !authUser ? (
            <Navigate to="/login" replace />
          ) : authUser.hasPaid ? (
            <Navigate to="/accounts" replace />
          ) : (
            <PaymentPage
              user={authUser}
              onPaymentComplete={handlePaymentComplete}
              onSignOut={handleSignOut}
            />
          )
        }
      />

      {authUser && authUser.hasPaid ? (
        <Route
          element={<AppShell user={authUser} onSignOut={handleSignOut} />}
        >
          <Route
            path="/accounts"
            element={<AccountsPage accounts={accounts} />}
          />
          <Route
            path="/accounts/new"
            element={
              <CreateAccountPage onCreateAccount={handleCreateAccount} />
            }
          />
          <Route
            path="/contacts"
            element={<ContactsPage contacts={contacts} />}
          />
          <Route path="/deals" element={<DealsPage deals={deals} />} />
          <Route
            path="/deals/kanban"
            element={<DealsKanbanPage deals={deals} />}
          />
          <Route
            path="/deals/tasks"
            element={<DealsTasksPage tasks={dealTasks} />}
          />
          <Route path="/sync-ledger" element={<SyncLedgerPage />} />
        </Route>
      ) : null}

      <Route
        path="*"
        element={
          <Navigate to={authUser ? authenticatedHome : '/login'} replace />
        }
      />
    </Routes>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
