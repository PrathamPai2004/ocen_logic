import { useMemo, useState } from 'react';
import { BriefcaseIcon, SearchIcon } from '../components/Icons';
import {
  ACCOUNT_OWNER_OPTIONS,
  ACCOUNT_STAGE_OPTIONS,
} from '../data/crmOptions';
import type { DealRecord } from '../types/crm';
import '../styles/crmPages.css';
import './DealsKanbanPage.css';

interface DealsKanbanPageProps {
  deals: DealRecord[];
}

export function DealsKanbanPage({ deals }: DealsKanbanPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOwner, setSelectedOwner] = useState('');

  const filteredDeals = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return deals.filter((deal) => {
      if (
        query &&
        !`${deal.dealName} ${deal.accountName} ${deal.owner}`
          .toLowerCase()
          .includes(query)
      ) {
        return false;
      }
      if (selectedOwner && deal.owner !== selectedOwner) {
        return false;
      }
      return true;
    });
  }, [deals, searchQuery, selectedOwner]);

  return (
    <div className="crm-page">
      <header className="crm-page-header">
        <div className="crm-title-group">
          <h1 className="crm-title">Deals Kanban</h1>
          <p className="crm-subtitle">
            Visualize deals across pipeline stages.
          </p>
        </div>

        <div className="crm-header-actions">
          <div className="stat-pill-card">
            <div className="stat-pill-icon-box">
              <BriefcaseIcon className="stat-pill-icon" />
            </div>
            <div className="stat-pill-meta">
              <span className="stat-pill-label">Total Deals</span>
              <span className="stat-pill-value">{deals.length}</span>
            </div>
          </div>
        </div>
      </header>

      <section className="filter-card" aria-label="Deals Kanban filters">
        <div className="filter-row">
          <div className="filter-controls">
            <div className="filter-search-wrap">
              <SearchIcon className="filter-search-icon" />
              <input
                type="text"
                className="filter-search-input"
                placeholder="Search deals..."
                aria-label="Search deals on board"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <select
              className="filter-select"
              aria-label="Filter board by owner"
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

            <button
              type="button"
              className="filter-clear-btn"
              onClick={() => {
                setSearchQuery('');
                setSelectedOwner('');
              }}
            >
              Clear
            </button>
          </div>
        </div>
      </section>

      <section className="kanban-board" aria-label="Deals pipeline stages">
        {ACCOUNT_STAGE_OPTIONS.map((stage) => {
          const stageDeals = filteredDeals.filter(
            (deal) => deal.stage === stage,
          );

          return (
            <div key={stage} className="kanban-column">
              <div className="kanban-column-header">
                <div className="kanban-column-title-wrap">
                  <span className="kanban-stage-dot" />
                  <h2 className="kanban-column-title">{stage}</h2>
                </div>
                <span className="kanban-count-badge">{stageDeals.length}</span>
              </div>

              <div className="kanban-column-body">
                {stageDeals.length === 0 ? (
                  <div className="kanban-empty-slot">
                    No deals in this stage
                  </div>
                ) : (
                  stageDeals.map((deal) => (
                    <article key={deal.id} className="kanban-card">
                      <div className="kanban-card-title">{deal.dealName}</div>
                      <div className="kanban-card-subtitle">
                        {deal.accountName}
                      </div>
                      <div className="kanban-card-footer">
                        <span>{deal.amount}</span>
                        <span>{deal.owner}</span>
                      </div>
                    </article>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
