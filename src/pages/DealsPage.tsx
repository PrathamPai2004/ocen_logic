import { useMemo, useState } from 'react';
import { BriefcaseIcon, SearchIcon } from '../components/Icons';
import {
  ACCOUNT_OWNER_OPTIONS,
  ACCOUNT_STAGE_OPTIONS,
} from '../data/crmOptions';
import type { DealRecord } from '../types/crm';
import '../styles/crmPages.css';

interface DealsPageProps {
  deals: DealRecord[];
}

export function DealsPage({ deals }: DealsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOwner, setSelectedOwner] = useState('');
  const [selectedStage, setSelectedStage] = useState('');

  const filteredDeals = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return deals.filter((deal) => {
      if (
        query &&
        !`${deal.dealName} ${deal.accountName} ${deal.owner} ${deal.stage}`
          .toLowerCase()
          .includes(query)
      ) {
        return false;
      }
      if (selectedOwner && deal.owner !== selectedOwner) {
        return false;
      }
      if (selectedStage && deal.stage !== selectedStage) {
        return false;
      }
      return true;
    });
  }, [deals, searchQuery, selectedOwner, selectedStage]);

  return (
    <div className="crm-page">
      <header className="crm-page-header">
        <div className="crm-title-group">
          <h1 className="crm-title">Deals Database</h1>
          <p className="crm-subtitle">
            Track active deals, stages, and lending pipeline value.
          </p>
        </div>

        <div className="crm-header-actions">
          <div className="stat-pill-card">
            <div className="stat-pill-icon-box">
              <BriefcaseIcon className="stat-pill-icon" />
            </div>
            <div className="stat-pill-meta">
              <span className="stat-pill-label">Active Deals</span>
              <span className="stat-pill-value">{deals.length}</span>
            </div>
          </div>
        </div>
      </header>

      <section className="filter-card" aria-label="Deals filters">
        <div className="filter-row">
          <div className="filter-controls">
            <div className="filter-search-wrap">
              <SearchIcon className="filter-search-icon" />
              <input
                type="text"
                className="filter-search-input"
                placeholder="Search deals..."
                aria-label="Search deals"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <select
              className="filter-select"
              aria-label="Filter deals by owner"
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
              aria-label="Filter deals by stage"
              value={selectedStage}
              onChange={(e) => setSelectedStage(e.target.value)}
            >
              <option value="">All Stages</option>
              {ACCOUNT_STAGE_OPTIONS.map((stage) => (
                <option key={stage} value={stage}>
                  {stage}
                </option>
              ))}
            </select>

            <button
              type="button"
              className="filter-clear-btn"
              onClick={() => {
                setSearchQuery('');
                setSelectedOwner('');
                setSelectedStage('');
              }}
            >
              Clear
            </button>
          </div>
        </div>
      </section>

      <section className="table-card" aria-label="Deals pipeline">
        <div className="table-scroll">
          <table className="crm-table">
            <thead>
              <tr>
                <th>Deal</th>
                <th>Account</th>
                <th>Owner</th>
                <th>Stage</th>
                <th>Amount</th>
                <th>Closing Date</th>
                <th>Priority</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredDeals.length === 0 ? (
                <tr>
                  <td colSpan={8} className="empty-table-cell">
                    {deals.length === 0
                      ? 'No deals available yet.'
                      : 'No deals match your current filters.'}
                  </td>
                </tr>
              ) : (
                filteredDeals.map((deal) => (
                  <tr key={deal.id}>
                    <td>
                      <span className="cell-primary">{deal.dealName}</span>
                      <span className="cell-secondary">{deal.id}</span>
                    </td>
                    <td>{deal.accountName}</td>
                    <td>{deal.owner}</td>
                    <td>{deal.stage}</td>
                    <td className="cell-primary">{deal.amount}</td>
                    <td>{deal.closingDate}</td>
                    <td>{deal.priority}</td>
                    <td>
                      <span
                        className={`status-pill${
                          deal.status === 'Approved'
                            ? ' status-pill--success'
                            : deal.status === 'In Progress'
                              ? ' status-pill--warn'
                              : ''
                        }`}
                      >
                        <span className="status-pill-dot" />
                        <span>{deal.status}</span>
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
            Showing <strong>{filteredDeals.length}</strong> of{' '}
            <strong>{deals.length}</strong> deals
          </span>
        </footer>
      </section>
    </div>
  );
}
