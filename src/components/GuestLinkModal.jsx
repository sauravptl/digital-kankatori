import { useEffect, useId, useState } from 'react';
import { buildGuestInviteUrl } from '../utils/guestPersonalization';
import './FloatingControls.css';

async function copyText(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall back to execCommand below when Clipboard API permission is denied.
    }
  }

  if (typeof document !== 'undefined' && typeof document.execCommand === 'function') {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  }

  return false;
}

/**
 * Gujarati host helper modal to generate and copy personalized `?to=` invitation links.
 */
export default function GuestLinkModal({ isOpen = false, onClose }) {
  const [guestName, setGuestName] = useState('');
  const [copied, setCopied] = useState(false);
  const titleId = useId();
  const inputId = useId();

  useEffect(() => {
    if (!isOpen) {
      setCopied(false);
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://localhost';
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';
  const inviteUrl = buildGuestInviteUrl(origin, pathname, guestName);

  const handleNameChange = (event) => {
    setGuestName(event.target.value);
    if (copied) {
      setCopied(false);
    }
  };

  const handleCopy = async () => {
    try {
      const ok = await copyText(inviteUrl);
      if (ok) {
        setCopied(true);
      }
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="guest-modal-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose?.();
        }
      }}
    >
      <div
        className="guest-modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <h2 id={titleId} className="guest-modal-title">
          Create Guest Link
        </h2>
        <p className="guest-modal-subtitle">
          Enter a guest name to copy a personalized invitation link
        </p>

        <div>
          <label htmlFor={inputId} className="guest-modal-label">
            Guest Name
          </label>
          <input
            id={inputId}
            type="text"
            className="guest-modal-input"
            value={guestName}
            onChange={handleNameChange}
            placeholder="e.g. Mr. Rameshbhai Patel"
          />
        </div>

        <div className="guest-modal-preview" aria-live="polite">
          {inviteUrl}
        </div>

        {copied ? <p className="guest-modal-status">Copied!</p> : null}

        <div className="guest-modal-actions">
          <button
            type="button"
            className="guest-modal-btn guest-modal-btn--primary"
            onClick={handleCopy}
          >
            Copy Link
          </button>
          <button
            type="button"
            className="guest-modal-btn guest-modal-btn--secondary"
            onClick={() => onClose?.()}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
