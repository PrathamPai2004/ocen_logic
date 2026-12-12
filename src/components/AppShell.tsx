import { type ReactNode, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import type { AuthUser } from '../types/auth';
import {
  BrandMarkIcon,
  BriefcaseIcon,
  BuildingIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  LogOutIcon,
  MenuIcon,
  SyncIcon,
  UsersIcon,
} from './Icons';
import './AppShell.css';

interface AppShellProps {
  user: AuthUser;
  onSignOut: () => void;
}

interface SidebarSubItem {
  to: string;
  label: string;
  end?: boolean;
}

interface SidebarGroupProps {
  label: string;
  basePath: string;
  isActiveGroup: boolean;
  icon: ReactNode;
  items: readonly SidebarSubItem[];
  expanded: boolean;
  collapsed: boolean;
  onToggle: () => void;
  onNavigate: () => void;
}

function SidebarExpandableGroup({
  label,
  basePath,
  isActiveGroup,
  icon,
  items,
  expanded,
  collapsed,
  onToggle,
  onNavigate,
}: SidebarGroupProps) {
  return (
    <div className="sidebar-group">
      {collapsed ? (
        <NavLink
          to={basePath}
          onClick={onNavigate}
          className={`sidebar-nav-item${
            isActiveGroup ? ' sidebar-nav-item--active' : ''
          }`}
          title={label}
        >
          {icon}
        </NavLink>
      ) : (
        <>
          <button
            type="button"
            className={`sidebar-nav-item sidebar-nav-trigger${
              isActiveGroup ? ' sidebar-nav-item--active' : ''
            }`}
            onClick={onToggle}
            aria-expanded={expanded}
          >
            <span className="sidebar-nav-label-wrap">
              {icon}
              <span>{label}</span>
            </span>
            {expanded ? (
              <ChevronDownIcon className="sidebar-chevron-icon" />
            ) : (
              <ChevronRightIcon className="sidebar-chevron-icon" />
            )}
          </button>

          {expanded ? (
            <div className="sidebar-submenu">
              {items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    `sidebar-subitem${
                      isActive ? ' sidebar-subitem--active' : ''
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}

const ACCOUNTS_SUB_ITEMS: readonly SidebarSubItem[] = [
  { to: '/accounts', label: 'Accounts Database', end: true },
  { to: '/accounts/new', label: 'Account Tasks' },
];

const DEALS_SUB_ITEMS: readonly SidebarSubItem[] = [
  { to: '/deals', label: 'Deals Database', end: true },
  { to: '/deals/kanban', label: 'Deals Kanban' },
  { to: '/deals/tasks', label: 'Deals Tasks' },
];

function getUserInitials(username: string): string {
  const cleaned = username.trim();
  if (!cleaned) return 'US';
  const parts = cleaned.split(/[._\-\s]+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return cleaned.slice(0, 2).toUpperCase();
}

/**
 * Shared application shell with a collapsible left sidebar containing
 * Accounts, Contacts, and Deals navigation.
 */
export function AppShell({ user, onSignOut }: AppShellProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const isAccountsRoute = location.pathname.startsWith('/accounts');
  const isDealsRoute = location.pathname.startsWith('/deals');
  const isSyncLedgerRoute = location.pathname === '/sync-ledger';
  const isCreateAccountRoute = location.pathname === '/accounts/new';

  const [collapsed, setCollapsed] = useState(isCreateAccountRoute);
  const [accountsExpanded, setAccountsExpanded] = useState(true);
  const [dealsExpanded, setDealsExpanded] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  const initials = getUserInitials(user.username);

  function closeMobileDrawer() {
    setMobileOpen(false);
  }

  return (
    <div className={`app-shell${collapsed ? ' app-shell--collapsed' : ''}`}>
      <header className="mobile-topbar">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          <MenuIcon className="mobile-menu-icon" />
        </button>
        <div className="mobile-brand">
          <BrandMarkIcon className="sidebar-brand-icon" />
          <span className="sidebar-brand-title">Ocen Logic</span>
        </div>
      </header>

      {mobileOpen ? (
        <div
          className="sidebar-backdrop"
          onClick={closeMobileDrawer}
          aria-hidden="true"
        />
      ) : null}

      <aside
        className={`app-sidebar${collapsed ? ' app-sidebar--collapsed' : ''}${
          mobileOpen ? ' app-sidebar--mobile-open' : ''
        }`}
        aria-label="Primary Sidebar"
      >
        <div className="sidebar-top">
          <div className="sidebar-brand">
            <BrandMarkIcon className="sidebar-brand-icon" />
            {!collapsed ? (
              <div className="sidebar-brand-text">
                <span className="sidebar-brand-title">Ocen Logic</span>
                <span className="sidebar-brand-subtitle">
                  Account Management
                </span>
              </div>
            ) : null}
          </div>
          <button
            type="button"
            className="sidebar-collapse-btn"
            onClick={() => setCollapsed((prev) => !prev)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <MenuIcon className="sidebar-collapse-icon" />
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Main Navigation">
          <SidebarExpandableGroup
            label="Accounts"
            basePath="/accounts"
            isActiveGroup={isAccountsRoute}
            icon={<BuildingIcon className="sidebar-nav-icon" />}
            items={ACCOUNTS_SUB_ITEMS}
            expanded={accountsExpanded}
            collapsed={collapsed}
            onToggle={() => setAccountsExpanded((prev) => !prev)}
            onNavigate={closeMobileDrawer}
          />

          <NavLink
            to="/contacts"
            onClick={closeMobileDrawer}
            className={({ isActive }) =>
              `sidebar-nav-item${isActive ? ' sidebar-nav-item--active' : ''}`
            }
            title="Contacts"
          >
            <span className="sidebar-nav-label-wrap">
              <UsersIcon className="sidebar-nav-icon" />
              {!collapsed ? <span>Contacts</span> : null}
            </span>
            {!collapsed ? (
              <ChevronRightIcon className="sidebar-chevron-icon" />
            ) : null}
          </NavLink>

          <SidebarExpandableGroup
            label="Deals"
            basePath="/deals"
            isActiveGroup={isDealsRoute}
            icon={<BriefcaseIcon className="sidebar-nav-icon" />}
            items={DEALS_SUB_ITEMS}
            expanded={dealsExpanded}
            collapsed={collapsed}
            onToggle={() => setDealsExpanded((prev) => !prev)}
            onNavigate={closeMobileDrawer}
          />

          <div className="sidebar-divider" aria-hidden="true" />

          <button
            type="button"
            className={`sidebar-sync-btn${
              isSyncLedgerRoute ? ' sidebar-sync-btn--active' : ''
            }`}
            onClick={() => {
              closeMobileDrawer();
              navigate('/sync-ledger');
            }}
            title="Sync Ledger"
            aria-current={isSyncLedgerRoute ? 'page' : undefined}
          >
            <span className="sidebar-nav-label-wrap">
              <SyncIcon className="sidebar-nav-icon" />
              {!collapsed ? <span>Sync Ledger</span> : null}
            </span>
            {!collapsed ? (
              <ChevronRightIcon className="sidebar-chevron-icon" />
            ) : null}
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-user">
            <div className="sidebar-avatar" aria-hidden="true">
              {initials}
              <span className="sidebar-avatar-dot" />
            </div>
            {!collapsed ? (
              <div className="sidebar-user-meta">
                <span className="sidebar-user-name">{user.username}</span>
                <span className="sidebar-user-role">{user.role}</span>
              </div>
            ) : null}
          </div>
          <button
            type="button"
            className="sidebar-signout-btn"
            onClick={onSignOut}
            aria-label="Sign out"
            title="Sign out"
          >
            <LogOutIcon className="sidebar-signout-icon" />
            {!collapsed ? <span>Sign out</span> : null}
          </button>
        </div>
      </aside>

      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}
