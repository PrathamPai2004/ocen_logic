import { type ChangeEvent, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  CheckCircleIcon,
  InfoIcon,
  MoreVerticalIcon,
  PlusIcon,
  RefreshIcon,
  SearchIcon,
  SlidersIcon,
  UploadIcon,
  UsersIcon,
} from '../components/Icons';
import {
  ACCOUNT_OWNER_OPTIONS,
  ACCOUNT_STATUS_OPTIONS,
  SOURCE_OPTIONS,
  SOURCE_TYPE_OPTIONS,
} from '../data/crmOptions';
import type { AccountRecord } from '../types/crm';
import '../styles/crmPages.css';

interface AccountsPageProps {
  accounts: AccountRecord[];
}

interface ColumnConfig {
  industry: boolean;
  status: boolean;
  owner: boolean;
  stage: boolean;
  city: boolean;
}

interface AccountsLocationState {
  createdAccountName?: string;
}

const PAGE_SIZE = 10;

export function AccountsPage({ accounts }: AccountsPageProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const locationState = location.state as AccountsLocationState | null;

  const [idQuery, setIdQuery] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOwner, setSelectedOwner] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedSource, setSelectedSource] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [showColumnsMenu, setShowColumnsMenu] = useState(false);
  const [columns, setColumns] = useState<ColumnConfig>({
    industry: true,
    status: true,
    owner: true,
    stage: true,
    city: true,
  });
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [bannerMessage, setBannerMessage] = useState<string | null>(
    locationState?.createdAccountName
      ? `Account "${locationState.createdAccountName}" has been created.`
      : null,
  );

  const csvInputRef = useRef<HTMLInputElement>(null);

  const filteredAccounts = useMemo(() => {
    const idFilter = idQuery.trim().toLowerCase();
    const queryFilter = searchQuery.trim().toLowerCase();

    return accounts.filter((account) => {
      if (idFilter && !account.id.toLowerCase().includes(idFilter)) {
        return false;
      }
      if (
        queryFilter &&
        !`${account.accountName} ${account.customerName} ${account.industry} ${account.city} ${account.pan}`
          .toLowerCase()
          .includes(queryFilter)
      ) {
        return false;
      }
      if (selectedOwner && account.accountOwner !== selectedOwner) {
        return false;
      }
      if (selectedStatus && account.accountStatus !== selectedStatus) {
        return false;
      }
      if (selectedSource && account.source !== selectedSource) {
        return false;
      }
      if (selectedType && account.sourceType !== selectedType) {
        return false;
      }
      return true;
    });
  }, [
    accounts,
    idQuery,
    searchQuery,
    selectedOwner,
    selectedStatus,
    selectedSource,
    selectedType,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredAccounts.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageStart = (safePage - 1) * PAGE_SIZE;
  const pagedAccounts = filteredAccounts.slice(
    pageStart,
    pageStart + PAGE_SIZE,
  );

  function handleClearFilters() {
    setIdQuery('');
    setSearchQuery('');
    setSelectedOwner('');
    setSelectedStatus('');
    setSelectedSource('');
    setSelectedType('');
    setPage(1);
  }

  function handleToggleSelectAll(checked: boolean) {
    if (checked) {
      setSelectedIds(pagedAccounts.map((acc) => acc.id));
    } else {
      setSelectedIds([]);
    }
  }

  function handleToggleRow(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  function handleCsvChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) {
      setBannerMessage(`Selected "${file.name}" for CSV upload preview.`);
      event.target.value = '';
    }
  }

  const allOnPageSelected =
    pagedAccounts.length > 0 &&
    pagedAccounts.every((acc) => selectedIds.includes(acc.id));

  return (
    <div className="crm-page">
      <header className="crm-page-header">
        <div className="crm-title-group">
          <h1 className="crm-title">Accounts</h1>
          <p className="crm-subtitle">
            Manage and track all your accounts in one place.
          </p>
        </div>

        <div className="crm-header-actions">
          <div className="stat-pill-card">
            <div className="stat-pill-icon-box">
              <UsersIcon className="stat-pill-icon" />
            </div>
            <div className="stat-pill-meta">
              <span className="stat-pill-label">Total Accounts</span>
              <span className="stat-pill-value">
                {accounts.length.toLocaleString()}
              </span>
            </div>
          </div>

          <Link to="/accounts/new" className="btn-primary-blue">
            <PlusIcon className="btn-svg" />
            <span>Create Account</span>
          </Link>

          <button
            type="button"
            className="btn-secondary-white"
            onClick={() => csvInputRef.current?.click()}
          >
            <UploadIcon className="btn-svg" />
            <span>Accounts CSV Upload</span>
          </button>
          <input
            ref={csvInputRef}
            type="file"
            accept=".csv"
            hidden
            onChange={handleCsvChange}
          />

          <button
            type="button"
            className="btn-icon-square"
            aria-label="Refresh accounts"
            title="Refresh accounts"
            onClick={() => {
              setPage(1);
              setBannerMessage('Accounts list refreshed.');
            }}
          >
            <RefreshIcon className="btn-svg" />
          </button>
        </div>
      </header>

      {bannerMessage ? (
        <div className="crm-toast" role="status" aria-live="polite">
          <span className="crm-toast-left">
            <CheckCircleIcon className="btn-svg" />
            <span>{bannerMessage}</span>
          </span>
          <button
            type="button"
            className="crm-toast-dismiss"
            onClick={() => setBannerMessage(null)}
          >
            Dismiss
          </button>
        </div>
      ) : null}

      <section className="filter-card" aria-label="Accounts filters">
        <div className="filter-row">
          <div className="filter-controls">
            <input
              type="text"
              className="filter-id-input"
              placeholder="# ID"
              aria-label="Filter by Account ID"
              value={idQuery}
              onChange={(e) => {
                setIdQuery(e.target.value);
                setPage(1);
              }}
            />

            <div className="filter-search-wrap">
              <SearchIcon className="filter-search-icon" />
              <input
                type="text"
                className="filter-search-input"
                placeholder="Search accounts..."
                aria-label="Search accounts"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(1);
                }}
              />
            </div>

            <button
              type="button"
              className="filter-search-btn"
              onClick={() => setPage(1)}
            >
              <SearchIcon className="btn-svg" />
              <span>Search</span>
            </button>

            <select
              className="filter-select"
              aria-label="Filter by Owner"
              value={selectedOwner}
              onChange={(e) => {
                setSelectedOwner(e.target.value);
                setPage(1);
              }}
            >
              <option value="">All Owners</option>
              {ACCOUNT_OWNER_OPTIONS.map((owner) => (
                <option key={owner} value={owner}>
                  {owner}
                </option>
              ))}
            </select>

            <select
              className="filter-select"
              aria-label="Filter by Status"
              value={selectedStatus}
              onChange={(e) => {
                setSelectedStatus(e.target.value);
                setPage(1);
              }}
            >
              <option value="">All Statuses</option>
              {ACCOUNT_STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div className="columns-menu-wrap">
            <button
              type="button"
              className="btn-secondary-white"
              onClick={() => setShowColumnsMenu((prev) => !prev)}
              aria-expanded={showColumnsMenu}
            >
              <SlidersIcon className="btn-svg" />
              <span>Manage Columns</span>
            </button>

            {showColumnsMenu ? (
              <div className="columns-popover">
                <span className="columns-popover-title">Visible Columns</span>
                {(
                  [
                    ['industry', 'Industry'],
                    ['status', 'Account Status'],
                    ['owner', 'Account Owner'],
                    ['stage', 'Account Stage'],
                    ['city', 'City'],
                  ] as const
                ).map(([key, label]) => (
                  <label key={key} className="columns-option">
                    <input
                      type="checkbox"
                      checked={columns[key]}
                      onChange={() =>
                        setColumns((prev) => ({
                          ...prev,
                          [key]: !prev[key],
                        }))
                      }
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div className="filter-row">
          <div className="filter-controls">
            <select
              className="filter-select"
              aria-label="Filter by Source"
              value={selectedSource}
              onChange={(e) => {
                setSelectedSource(e.target.value);
                setPage(1);
              }}
            >
              <option value="">All Sources</option>
              {SOURCE_OPTIONS.map((source) => (
                <option key={source} value={source}>
                  {source}
                </option>
              ))}
            </select>

            <select
              className="filter-select"
              aria-label="Filter by Type"
              value={selectedType}
              onChange={(e) => {
                setSelectedType(e.target.value);
                setPage(1);
              }}
            >
              <option value="">All Types</option>
              {SOURCE_TYPE_OPTIONS.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>

            <button
              type="button"
              className="btn-secondary-white"
              onClick={() => setShowAdvancedFilters((prev) => !prev)}
            >
              <SlidersIcon className="btn-svg" />
              <span>Filters</span>
            </button>

            <button
              type="button"
              className="filter-clear-btn"
              onClick={handleClearFilters}
            >
              Clear
            </button>
          </div>
        </div>

        {showAdvancedFilters ? (
          <div className="crm-subtitle">
            Active filter matches: {filteredAccounts.length} of{' '}
            {accounts.length} accounts.
          </div>
        ) : null}
      </section>

      <section className="table-card" aria-label="Accounts Database">
        <div className="table-scroll">
          <table className="crm-table">
            <thead>
              <tr>
                <th className="table-checkbox-col">
                  <input
                    type="checkbox"
                    aria-label="Select all accounts on page"
                    checked={allOnPageSelected}
                    onChange={(e) => handleToggleSelectAll(e.target.checked)}
                  />
                </th>
                <th>Account</th>
                {columns.industry ? <th>Industry</th> : null}
                {columns.status ? <th>Status</th> : null}
                {columns.owner ? <th>Owner</th> : null}
                {columns.stage ? <th>Stage</th> : null}
                {columns.city ? <th>City</th> : null}
                <th aria-label="Row actions" />
              </tr>
            </thead>
            <tbody>
              {pagedAccounts.length === 0 ? (
                <tr>
                  <td colSpan={8} className="empty-table-cell">
                    {accounts.length === 0 ? (
                      <>
                        No accounts available yet.{' '}
                        <button
                          type="button"
                          className="filter-clear-btn"
                          onClick={() => navigate('/accounts/new')}
                        >
                          Create an account
                        </button>
                      </>
                    ) : (
                      <>
                        No accounts match your current filters.{' '}
                        <button
                          type="button"
                          className="filter-clear-btn"
                          onClick={handleClearFilters}
                        >
                          Clear filters
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ) : (
                pagedAccounts.map((account) => (
                  <tr key={account.id}>
                    <td>
                      <input
                        type="checkbox"
                        aria-label={`Select ${account.accountName}`}
                        checked={selectedIds.includes(account.id)}
                        onChange={() => handleToggleRow(account.id)}
                      />
                    </td>
                    <td>
                      <span className="cell-primary">
                        {account.accountName}
                      </span>
                      <span className="cell-secondary">
                        {account.id} · {account.customerName}
                      </span>
                    </td>
                    {columns.industry ? <td>{account.industry}</td> : null}
                    {columns.status ? (
                      <td>
                        <div className="status-cell-wrap">
                          <span
                            className="status-info-btn"
                            title={`Owner: ${account.accountOwner}`}
                          >
                            <InfoIcon className="status-info-icon" />
                          </span>
                          <span className="status-pill">
                            <span className="status-pill-dot" />
                            <span>
                              {account.accountStatus} · {account.daysInStatus}d
                            </span>
                          </span>
                        </div>
                      </td>
                    ) : null}
                    {columns.owner ? <td>{account.accountOwner}</td> : null}
                    {columns.stage ? <td>{account.accountStage}</td> : null}
                    {columns.city ? (
                      <td>
                        {account.city}
                        <span className="cell-secondary">{account.state}</span>
                      </td>
                    ) : null}
                    <td>
                      <button
                        type="button"
                        className="row-action-btn"
                        aria-label={`More options for ${account.accountName}`}
                        title={account.phoneNo}
                      >
                        <MoreVerticalIcon className="btn-svg" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <footer className="table-footer">
          <span>
            Showing{' '}
            <strong>{filteredAccounts.length === 0 ? 0 : pageStart + 1}</strong>{' '}
            to{' '}
            <strong>
              {Math.min(pageStart + PAGE_SIZE, filteredAccounts.length)}
            </strong>{' '}
            of <strong>{filteredAccounts.length}</strong> accounts
          </span>

          <div className="pagination-controls">
            <span>
              Page <strong>{safePage}</strong> of <strong>{totalPages}</strong>
            </span>
            <button
              type="button"
              className="page-btn"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              &lt;
            </button>
            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
              (pageNum) => (
                <button
                  key={pageNum}
                  type="button"
                  className={`page-btn${
                    pageNum === safePage ? ' page-btn--active' : ''
                  }`}
                  onClick={() => setPage(pageNum)}
                >
                  {pageNum}
                </button>
              ),
            )}
            <button
              type="button"
              className="page-btn"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              &gt;
            </button>
          </div>
        </footer>
      </section>
    </div>
  );
}
