import { useMemo, useState } from 'react';
import { BriefcaseIcon, SearchIcon } from '../components/Icons';
import {
  ACCOUNT_OWNER_OPTIONS,
  DEAL_TASK_STATUS_OPTIONS,
} from '../data/crmOptions';
import type { DealTaskRecord } from '../types/crm';
import '../styles/crmPages.css';

interface DealsTasksPageProps {
  tasks: DealTaskRecord[];
}

export function DealsTasksPage({ tasks }: DealsTasksPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAssignee, setSelectedAssignee] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return tasks.filter((task) => {
      if (
        query &&
        !`${task.taskTitle} ${task.dealName} ${task.assignedTo}`
          .toLowerCase()
          .includes(query)
      ) {
        return false;
      }
      if (selectedAssignee && task.assignedTo !== selectedAssignee) {
        return false;
      }
      if (selectedStatus && task.status !== selectedStatus) {
        return false;
      }
      return true;
    });
  }, [tasks, searchQuery, selectedAssignee, selectedStatus]);

  return (
    <div className="crm-page">
      <header className="crm-page-header">
        <div className="crm-title-group">
          <h1 className="crm-title">Deals Tasks</h1>
          <p className="crm-subtitle">
            Track follow-ups and action items across your deals.
          </p>
        </div>

        <div className="crm-header-actions">
          <div className="stat-pill-card">
            <div className="stat-pill-icon-box">
              <BriefcaseIcon className="stat-pill-icon" />
            </div>
            <div className="stat-pill-meta">
              <span className="stat-pill-label">Total Tasks</span>
              <span className="stat-pill-value">{tasks.length}</span>
            </div>
          </div>
        </div>
      </header>

      <section className="filter-card" aria-label="Deals Tasks filters">
        <div className="filter-row">
          <div className="filter-controls">
            <div className="filter-search-wrap">
              <SearchIcon className="filter-search-icon" />
              <input
                type="text"
                className="filter-search-input"
                placeholder="Search deal tasks..."
                aria-label="Search deal tasks"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <select
              className="filter-select"
              aria-label="Filter tasks by assignee"
              value={selectedAssignee}
              onChange={(e) => setSelectedAssignee(e.target.value)}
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
              aria-label="Filter tasks by status"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
            >
              <option value="">All Statuses</option>
              {DEAL_TASK_STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>

            <button
              type="button"
              className="filter-clear-btn"
              onClick={() => {
                setSearchQuery('');
                setSelectedAssignee('');
                setSelectedStatus('');
              }}
            >
              Clear
            </button>
          </div>
        </div>
      </section>

      <section className="table-card" aria-label="Deals Tasks list">
        <div className="table-scroll">
          <table className="crm-table">
            <thead>
              <tr>
                <th>Task</th>
                <th>Deal</th>
                <th>Assigned To</th>
                <th>Due Date</th>
                <th>Priority</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredTasks.length === 0 ? (
                <tr>
                  <td colSpan={6} className="empty-table-cell">
                    {tasks.length === 0
                      ? 'No deal tasks available yet.'
                      : 'No deal tasks match your current filters.'}
                  </td>
                </tr>
              ) : (
                filteredTasks.map((task) => (
                  <tr key={task.id}>
                    <td>
                      <span className="cell-primary">{task.taskTitle}</span>
                      <span className="cell-secondary">{task.id}</span>
                    </td>
                    <td>{task.dealName}</td>
                    <td>{task.assignedTo}</td>
                    <td>{task.dueDate}</td>
                    <td>{task.priority}</td>
                    <td>
                      <span
                        className={`status-pill${
                          task.status === 'Completed'
                            ? ' status-pill--success'
                            : task.status === 'In Progress'
                              ? ' status-pill--warn'
                              : ''
                        }`}
                      >
                        <span className="status-pill-dot" />
                        <span>{task.status}</span>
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
            Showing <strong>{filteredTasks.length}</strong> of{' '}
            <strong>{tasks.length}</strong> tasks
          </span>
        </footer>
      </section>
    </div>
  );
}
