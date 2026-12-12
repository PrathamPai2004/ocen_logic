import { useMemo, useState } from 'react';
import { SearchIcon, UsersIcon } from '../components/Icons';
import {
  ACCOUNT_OWNER_OPTIONS,
  PROFILE_TYPE_OPTIONS,
} from '../data/crmOptions';
import type { ContactRecord } from '../types/crm';
import '../styles/crmPages.css';

interface ContactsPageProps {
  contacts: ContactRecord[];
}

export function ContactsPage({ contacts }: ContactsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOwner, setSelectedOwner] = useState('');
  const [selectedProfileType, setSelectedProfileType] = useState('');

  const filteredContacts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return contacts.filter((contact) => {
      if (
        query &&
        !`${contact.fullName} ${contact.accountName} ${contact.email} ${contact.phoneNo} ${contact.city}`
          .toLowerCase()
          .includes(query)
      ) {
        return false;
      }
      if (selectedOwner && contact.owner !== selectedOwner) {
        return false;
      }
      if (selectedProfileType && contact.profileType !== selectedProfileType) {
        return false;
      }
      return true;
    });
  }, [contacts, searchQuery, selectedOwner, selectedProfileType]);

  return (
    <div className="crm-page">
      <header className="crm-page-header">
        <div className="crm-title-group">
          <h1 className="crm-title">Contacts</h1>
          <p className="crm-subtitle">
            View and manage customer contacts across all accounts.
          </p>
        </div>

        <div className="crm-header-actions">
          <div className="stat-pill-card">
            <div className="stat-pill-icon-box">
              <UsersIcon className="stat-pill-icon" />
            </div>
            <div className="stat-pill-meta">
              <span className="stat-pill-label">Total Contacts</span>
              <span className="stat-pill-value">{contacts.length}</span>
            </div>
          </div>
        </div>
      </header>

      <section className="filter-card" aria-label="Contacts filters">
        <div className="filter-row">
          <div className="filter-controls">
            <div className="filter-search-wrap">
              <SearchIcon className="filter-search-icon" />
              <input
                type="text"
                className="filter-search-input"
                placeholder="Search contacts..."
                aria-label="Search contacts"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <select
              className="filter-select"
              aria-label="Filter contacts by owner"
              value={selectedOwner}
              onChange={(e) => setSelectedOwner(e.target.value)}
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
              aria-label="Filter contacts by profile type"
              value={selectedProfileType}
              onChange={(e) => setSelectedProfileType(e.target.value)}
            >
              <option value="">All Profile Types</option>
              {PROFILE_TYPE_OPTIONS.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>

            <button
              type="button"
              className="filter-clear-btn"
              onClick={() => {
                setSearchQuery('');
                setSelectedOwner('');
                setSelectedProfileType('');
              }}
            >
              Clear
            </button>
          </div>
        </div>
      </section>

      <section className="table-card" aria-label="Contacts directory">
        <div className="table-scroll">
          <table className="crm-table">
            <thead>
              <tr>
                <th>Contact</th>
                <th>Account</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Profile Type</th>
                <th>Language</th>
                <th>City</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredContacts.length === 0 ? (
                <tr>
                  <td colSpan={8} className="empty-table-cell">
                    {contacts.length === 0
                      ? 'No contacts available yet.'
                      : 'No contacts match your current filters.'}
                  </td>
                </tr>
              ) : (
                filteredContacts.map((contact) => (
                  <tr key={contact.id}>
                    <td>
                      <span className="cell-primary">{contact.fullName}</span>
                      <span className="cell-secondary">{contact.id}</span>
                    </td>
                    <td>{contact.accountName}</td>
                    <td>{contact.phoneNo}</td>
                    <td>{contact.email}</td>
                    <td>{contact.profileType}</td>
                    <td>{contact.preferredLanguage || 'English'}</td>
                    <td>{contact.city}</td>
                    <td>
                      <span
                        className={`status-pill${
                          contact.status === 'Verified'
                            ? ' status-pill--success'
                            : ''
                        }`}
                      >
                        <span className="status-pill-dot" />
                        <span>{contact.status}</span>
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <footer className="table-footer">
          <span>
            Showing <strong>{filteredContacts.length}</strong> of{' '}
            <strong>{contacts.length}</strong> contacts
          </span>
        </footer>
      </section>
    </div>
  );
}
