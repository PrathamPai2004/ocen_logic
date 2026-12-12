import { type ReactNode, useState } from 'react';
import {
  AppWindowIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  DownloadIcon,
  KeyIcon,
  LockIcon,
  SyncIcon,
} from '../components/Icons';
import '../styles/crmPages.css';
import './SyncLedgerPage.css';

interface SyncStepConfig {
  stepNumber: number;
  label: string;
  title: string;
  summary: string;
  previewLabel: string;
  instructions: readonly string[];
  icon: ReactNode;
}

const SYNC_STEPS: readonly SyncStepConfig[] = [
  {
    stepNumber: 1,
    label: 'Step 1',
    title: 'Install TallySync.exe',
    summary:
      'Download the TallySync desktop connector installer and complete the setup wizard on your Windows machine.',
    previewLabel: 'Installer Package — TallySync.exe',
    instructions: [
      'Click "(click here)" to download the TallySync.exe installer.',
      'Double-click TallySync.exe and follow the installation prompts.',
      'Wait for the installation confirmation screen before launching.',
    ],
    icon: <DownloadIcon className="sync-story-icon" />,
  },
  {
    stepNumber: 2,
    label: 'Step 2',
    title: 'Open the TallySync',
    summary:
      'Launch the TallySync application from your Desktop shortcut or Windows Start Menu.',
    previewLabel: 'Desktop Application — TallySync Connector',
    instructions: [
      'Open TallySync from your Desktop or Start Menu.',
      'Allow local network / Tally port access if prompted by Windows.',
      'Ensure your Tally company file is open and ready to connect.',
    ],
    icon: <AppWindowIcon className="sync-story-icon" />,
  },
  {
    stepNumber: 3,
    label: 'Step 3',
    title: 'Create account in TallySync and obtain the credentials',
    summary:
      'Register your TallySync organization account inside the app to generate your sync username and password credentials.',
    previewLabel: 'Account Setup & Credentials Generation',
    instructions: [
      'Select "Create Account" on the TallySync welcome screen.',
      'Enter your company details and verify your email or phone.',
      'Save the generated TallySync username and password credentials.',
    ],
    icon: <KeyIcon className="sync-story-icon" />,
  },
  {
    stepNumber: 4,
    label: 'Step 4',
    title: 'Login with the credentials',
    summary:
      'Sign in using the credentials obtained in Step 3 to authorize automatic ledger syncing.',
    previewLabel: 'Authenticate & Start Ledger Sync',
    instructions: [
      'Enter the username and password created in TallySync.',
      'Click Sign In to link TallySync with your Ocen Logic workspace.',
      'Verify the status indicator shows your ledger is ready to sync.',
    ],
    icon: <LockIcon className="sync-story-icon" />,
  },
];

/**
 * Interactive story/manual guide for connecting TallySync to Sync Ledger.
 */
export function SyncLedgerPage() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [downloadMessage, setDownloadMessage] = useState<string | null>(null);

  const activeStep = SYNC_STEPS[activeStepIndex];
  const progressPercent = ((activeStepIndex + 1) / SYNC_STEPS.length) * 100;

  function markStepComplete(stepNumber: number) {
    setCompletedSteps((prev) =>
      prev.includes(stepNumber) ? prev : [...prev, stepNumber],
    );
  }

  function handleDownloadInstaller() {
    markStepComplete(1);
    setActiveStepIndex(0);
    setDownloadMessage(
      'TallySync.exe installer package download started. Run the installer to continue to Step 2.',
    );
  }

  function handleToggleStepDone(stepNumber: number) {
    setCompletedSteps((prev) =>
      prev.includes(stepNumber)
        ? prev.filter((item) => item !== stepNumber)
        : [...prev, stepNumber],
    );
  }

  const isCurrentDone = completedSteps.includes(activeStep.stepNumber);

  return (
    <div className="sync-ledger-page">
      <header className="crm-page-header">
        <div className="crm-title-group">
          <h1 className="crm-title">Sync Ledger</h1>
          <p className="crm-subtitle">
            Follow this step-by-step manual to install TallySync and synchronize
            your ledger.
          </p>
        </div>

        <div className="crm-header-actions">
          <div className="sync-progress-card">
            <div className="stat-pill-icon-box">
              <SyncIcon className="stat-pill-icon" />
            </div>
            <div className="sync-progress-meta">
              <span className="sync-progress-label">
                {activeStep.label} of {SYNC_STEPS.length}
              </span>
              <div className="sync-progress-track">
                <div
                  className="sync-progress-fill"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {downloadMessage ? (
        <div className="crm-toast" role="status" aria-live="polite">
          <span className="crm-toast-left">
            <CheckCircleIcon className="btn-svg" />
            <span>{downloadMessage}</span>
          </span>
          <button
            type="button"
            className="crm-toast-dismiss"
            onClick={() => setDownloadMessage(null)}
          >
            Dismiss
          </button>
        </div>
      ) : null}

      <div className="sync-layout">
        <section
          className="sync-manual-card"
          aria-label="Sync Ledger setup steps"
        >
          <h2 className="sync-manual-heading">TallySync Setup Manual</h2>

          <ol className="sync-steps-list">
            {SYNC_STEPS.map((step, index) => {
              const isActive = index === activeStepIndex;
              const isDone = completedSteps.includes(step.stepNumber);

              return (
                <li
                  key={step.stepNumber}
                  tabIndex={0}
                  className={`sync-step-item${
                    isActive ? ' sync-step-item--active' : ''
                  }`}
                  onClick={() => setActiveStepIndex(index)}
                  onKeyDown={(event) => {
                    if (
                      event.target === event.currentTarget &&
                      (event.key === 'Enter' || event.key === ' ')
                    ) {
                      event.preventDefault();
                      setActiveStepIndex(index);
                    }
                  }}
                >
                  <span
                    className={`sync-step-badge${
                      isDone ? ' sync-step-badge--done' : ''
                    }`}
                  >
                    {isDone ? '✓' : step.stepNumber}
                  </span>

                  <div className="sync-step-content">
                    <span className="sync-step-kicker">{step.label}</span>
                    <h3 className="sync-step-title">
                      {step.title}
                      {step.stepNumber === 1 ? (
                        <>
                          {' '}
                          (
                          <button
                            type="button"
                            className="sync-click-here-btn"
                            onClick={(event) => {
                              event.stopPropagation();
                              handleDownloadInstaller();
                            }}
                          >
                            click here
                          </button>
                          )
                        </>
                      ) : null}
                    </h3>
                    <p className="sync-step-desc">{step.summary}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <section
          className="sync-story-card"
          aria-label="Step walkthrough details"
        >
          <div className="sync-story-header">
            <span className="sync-story-pill">
              {activeStep.label} of {SYNC_STEPS.length}
            </span>
            <button
              type="button"
              className="btn-secondary-white"
              onClick={() => handleToggleStepDone(activeStep.stepNumber)}
            >
              <CheckCircleIcon className="btn-svg" />
              <span>{isCurrentDone ? 'Completed' : 'Mark Step Done'}</span>
            </button>
          </div>

          <div className="sync-story-title-row">
            <div className="sync-story-icon-box">{activeStep.icon}</div>
            <div>
              <h2 className="sync-story-title">
                {activeStep.label}: {activeStep.title}
              </h2>
              <p className="sync-story-subtitle">{activeStep.summary}</p>
            </div>
          </div>

          <div className="sync-story-preview">
            <span className="sync-preview-caption">
              {activeStep.previewLabel}
            </span>
            <ul className="sync-checklist">
              {activeStep.instructions.map((instruction) => (
                <li key={instruction}>{instruction}</li>
              ))}
            </ul>

            {activeStep.stepNumber === 1 ? (
              <div>
                <button
                  type="button"
                  className="btn-primary-blue"
                  onClick={handleDownloadInstaller}
                >
                  <DownloadIcon className="btn-svg" />
                  <span>Download TallySync.exe</span>
                </button>
              </div>
            ) : null}
          </div>

          <footer className="sync-story-footer">
            <div className="sync-story-dots" aria-label="Step indicators">
              {SYNC_STEPS.map((step, index) => (
                <button
                  key={step.stepNumber}
                  type="button"
                  aria-label={`Go to ${step.label}`}
                  className={`sync-story-dot${
                    index === activeStepIndex ? ' sync-story-dot--active' : ''
                  }`}
                  onClick={() => setActiveStepIndex(index)}
                />
              ))}
            </div>

            <div className="sync-story-nav">
              <button
                type="button"
                className="btn-secondary-white"
                disabled={activeStepIndex === 0}
                onClick={() =>
                  setActiveStepIndex((prev) => Math.max(0, prev - 1))
                }
              >
                <ArrowLeftIcon className="btn-svg" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                className="btn-primary-blue"
                disabled={activeStepIndex === SYNC_STEPS.length - 1}
                onClick={() => {
                  markStepComplete(activeStep.stepNumber);
                  setActiveStepIndex((prev) =>
                    Math.min(SYNC_STEPS.length - 1, prev + 1),
                  );
                }}
              >
                <span>Next Step</span>
                <ArrowRightIcon className="btn-svg" />
              </button>
            </div>
          </footer>
        </section>
      </div>
    </div>
  );
}
