import { type FormEvent, useState } from 'react';
import {
  AlertCircleIcon,
  ArrowRightIcon,
  BrandMarkIcon,
  CheckCircleIcon,
  CreditCardIcon,
  LogOutIcon,
  ShieldCheckIcon,
} from '../components/Icons';
import type { AuthUser } from '../types/auth';
import './PaymentPage.css';

interface PaymentPageProps {
  user: AuthUser;
  onPaymentComplete: () => void;
  onSignOut: () => void;
}

type PaymentMethod = 'upi' | 'card' | 'netbanking';

const SUBSCRIPTION_RATE_RS = 499;
const BANK_OPTIONS = [
  'HDFC Bank',
  'ICICI Bank',
  'State Bank of India',
  'Axis Bank',
  'Kotak Mahindra Bank',
];

/**
 * Dummy subscription payment gate shown after login and before dashboard access.
 */
export function PaymentPage({
  user,
  onPaymentComplete,
  onSignOut,
}: PaymentPageProps) {
  const [seats, setSeats] = useState(1);
  const [method, setMethod] = useState<PaymentMethod>('upi');
  const [upiId, setUpiId] = useState(`${user.username}@okaxis`);
  const [cardHolder, setCardHolder] = useState(user.username);
  const [cardNumber, setCardNumber] = useState('4111 1111 1111 1111');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('123');
  const [selectedBank, setSelectedBank] = useState(BANK_OPTIONS[0]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isPaid, setIsPaid] = useState(false);

  const totalAmount = SUBSCRIPTION_RATE_RS * seats;

  function validatePaymentFields(): string | null {
    if (method === 'upi') {
      if (!upiId.trim() || !upiId.includes('@')) {
        return 'Enter a valid dummy UPI ID (e.g. pratham@okaxis).';
      }
      return null;
    }

    if (method === 'card') {
      if (
        !cardHolder.trim() ||
        cardNumber.replace(/\s+/g, '').length < 12 ||
        !cardExpiry.trim() ||
        cardCvv.trim().length < 3
      ) {
        return 'Enter dummy cardholder name, card number, expiry, and CVV.';
      }
      return null;
    }

    if (!selectedBank.trim()) {
      return 'Select a bank for NetBanking.';
    }

    return null;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const error = validatePaymentFields();
    if (error) {
      setErrorMessage(error);
      return;
    }

    setErrorMessage(null);
    setIsPaid(true);
    onPaymentComplete();
  }

  return (
    <main className="payment-page">
      <div className="payment-container">
        <section
          className="payment-summary-card"
          aria-labelledby="payment-heading"
        >
          <div className="payment-brand-row">
            <div className="payment-brand">
              <BrandMarkIcon className="payment-brand-icon" />
              <span>Ocen Logic</span>
            </div>
            <span className="payment-badge">R1X Subscription</span>
          </div>

          <div>
            <h1 id="payment-heading" className="payment-heading">
              Activate Your Subscription
            </h1>
            <p className="payment-subtitle">
              Complete the OCEN Logic subscription payment to access your
              dashboard.
            </p>
          </div>

          <div className="plan-highlight">
            <div className="plan-price-block">
              <span className="plan-price-value">Rs {totalAmount}</span>
              <span className="plan-price-unit">
                Rs {SUBSCRIPTION_RATE_RS} / user
              </span>
            </div>

            <div className="plan-details-block">
              <div>
                <h2 className="plan-title">OCEN Logic Subscription</h2>
                <p className="plan-caption">
                  per user: OCEN Logic subscription
                </p>
              </div>

              <div className="seat-control">
                <span>Users:</span>
                <div className="seat-stepper">
                  <button
                    type="button"
                    className="seat-btn"
                    aria-label="Decrease users"
                    disabled={seats <= 1 || isPaid}
                    onClick={() => setSeats((s) => Math.max(1, s - 1))}
                  >
                    -
                  </button>
                  <span className="seat-count">{seats}</span>
                  <button
                    type="button"
                    className="seat-btn"
                    aria-label="Increase users"
                    disabled={isPaid}
                    onClick={() => setSeats((s) => s + 1)}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="fee-schedule" aria-label="Customer pricing schedule">
            <div className="fee-schedule-header">Paid By Customer</div>
            <div className="fee-list">
              <div className="fee-row">
                <span className="fee-rate">0.025%</span>
                <span className="fee-desc">
                  NACH mandate fee on payments processed
                </span>
              </div>
              <div className="fee-row">
                <span className="fee-rate">Rs 2,768</span>
                <span className="fee-desc">
                  per CRISP login: GST, ITR, BSA, CIBIL, KYC
                </span>
              </div>
              <div className="fee-row">
                <span className="fee-rate fee-rate--indigo">2%</span>
                <span className="fee-desc">
                  debt structuring fee on the approved amount
                </span>
              </div>
            </div>
          </div>
        </section>

        <section
          className="payment-checkout-card"
          aria-label="Dummy payment checkout"
        >
          <div className="checkout-topbar">
            <span className="checkout-user-text">
              Signed in as <strong>{user.username}</strong>
            </span>
            <button
              type="button"
              className="checkout-signout-btn"
              onClick={onSignOut}
            >
              <LogOutIcon className="btn-svg" />
              <span>Sign out</span>
            </button>
          </div>

          <div className="demo-notice">
            <ShieldCheckIcon className="demo-notice-icon" />
            <span>Dummy Payment Page — No real charge will be made</span>
          </div>

          <div
            className="payment-method-tabs"
            role="tablist"
            aria-label="Payment method"
          >
            <button
              type="button"
              role="tab"
              aria-selected={method === 'upi'}
              className={`method-tab${
                method === 'upi' ? ' method-tab--active' : ''
              }`}
              onClick={() => {
                setMethod('upi');
                setErrorMessage(null);
              }}
            >
              UPI
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={method === 'card'}
              className={`method-tab${
                method === 'card' ? ' method-tab--active' : ''
              }`}
              onClick={() => {
                setMethod('card');
                setErrorMessage(null);
              }}
            >
              <CreditCardIcon className="btn-svg" />
              <span>Card</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={method === 'netbanking'}
              className={`method-tab${
                method === 'netbanking' ? ' method-tab--active' : ''
              }`}
              onClick={() => {
                setMethod('netbanking');
                setErrorMessage(null);
              }}
            >
              NetBanking
            </button>
          </div>

          <form className="payment-form" onSubmit={handleSubmit} noValidate>
            {method === 'upi' ? (
              <div className="payment-field">
                <label htmlFor="upi-id" className="payment-label">
                  UPI ID
                </label>
                <input
                  id="upi-id"
                  type="text"
                  className={`payment-input${
                    errorMessage ? ' payment-input--error' : ''
                  }`}
                  value={upiId}
                  onChange={(e) => {
                    setUpiId(e.target.value);
                    setErrorMessage(null);
                  }}
                  placeholder="username@okaxis"
                />
              </div>
            ) : null}

            {method === 'card' ? (
              <>
                <div className="payment-field">
                  <label htmlFor="card-holder" className="payment-label">
                    Cardholder Name
                  </label>
                  <input
                    id="card-holder"
                    type="text"
                    className="payment-input"
                    value={cardHolder}
                    onChange={(e) => {
                      setCardHolder(e.target.value);
                      setErrorMessage(null);
                    }}
                  />
                </div>
                <div className="payment-field">
                  <label htmlFor="card-number" className="payment-label">
                    Card Number
                  </label>
                  <input
                    id="card-number"
                    type="text"
                    className="payment-input"
                    value={cardNumber}
                    onChange={(e) => {
                      setCardNumber(e.target.value);
                      setErrorMessage(null);
                    }}
                  />
                </div>
                <div className="payment-row-2">
                  <div className="payment-field">
                    <label htmlFor="card-expiry" className="payment-label">
                      Expiry (MM/YY)
                    </label>
                    <input
                      id="card-expiry"
                      type="text"
                      className="payment-input"
                      value={cardExpiry}
                      onChange={(e) => {
                        setCardExpiry(e.target.value);
                        setErrorMessage(null);
                      }}
                    />
                  </div>
                  <div className="payment-field">
                    <label htmlFor="card-cvv" className="payment-label">
                      CVV
                    </label>
                    <input
                      id="card-cvv"
                      type="password"
                      className="payment-input"
                      value={cardCvv}
                      onChange={(e) => {
                        setCardCvv(e.target.value);
                        setErrorMessage(null);
                      }}
                    />
                  </div>
                </div>
              </>
            ) : null}

            {method === 'netbanking' ? (
              <div className="payment-field">
                <label htmlFor="bank-select" className="payment-label">
                  Select Bank
                </label>
                <select
                  id="bank-select"
                  className="payment-input"
                  value={selectedBank}
                  onChange={(e) => {
                    setSelectedBank(e.target.value);
                    setErrorMessage(null);
                  }}
                >
                  {BANK_OPTIONS.map((bank) => (
                    <option key={bank} value={bank}>
                      {bank}
                    </option>
                  ))}
                </select>
              </div>
            ) : null}

            <div className="payment-total-box">
              <div className="payment-total-line">
                <span>
                  OCEN Logic Subscription ({seats}{' '}
                  {seats === 1 ? 'user' : 'users'})
                </span>
                <span>Rs {totalAmount}</span>
              </div>
              <div className="payment-total-line payment-total-line--strong">
                <span>Total Payable</span>
                <span>Rs {totalAmount}</span>
              </div>
            </div>

            {errorMessage ? (
              <div className="status-banner status-banner--error" role="alert">
                <AlertCircleIcon className="status-banner-icon" />
                <span>{errorMessage}</span>
              </div>
            ) : null}

            {isPaid ? (
              <div className="status-banner" role="status" aria-live="polite">
                <CheckCircleIcon className="status-banner-icon" />
                <span>Payment Successful. Redirecting to dashboard...</span>
              </div>
            ) : null}

            <button
              type="submit"
              className="payment-submit-btn"
              disabled={isPaid}
            >
              <span>Pay Rs {totalAmount} &amp; Continue</span>
              <ArrowRightIcon className="btn-svg" />
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
