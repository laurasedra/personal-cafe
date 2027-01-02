'use client'

import { useState, useSyncExternalStore } from 'react'

const STORAGE_KEY = 'crema-rename-banner-dismissed'

function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange)
  return () => window.removeEventListener('storage', onChange)
}

function readDismissed() {
  try {
    return localStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

export function RenameBanner() {
  const storedDismissed = useSyncExternalStore(subscribe, readDismissed, () => true)
  const [dismissedNow, setDismissedNow] = useState(false)

  if (storedDismissed || dismissedNow) return null

  const dismiss = () => {
    setDismissedNow(true)
    try {
      localStorage.setItem(STORAGE_KEY, '1')
    } catch {
      // storage unavailable; banner just won't stay dismissed
    }
  }

  return (
    <div
      role="status"
      style={{
        background: '#f3e6d8',
        color: '#2c1a0e',
        padding: '0.6rem 1rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.75rem',
        fontSize: '0.9rem',
        borderBottom: '1px solid #e2cdb6',
      }}
    >
      <span>
        <strong>Personal Cafe is now Crema.</strong> Same app, same features, same saved places. Just a new name.
      </span>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss"
        style={{
          background: 'transparent',
          border: 'none',
          color: '#8a6a50',
          fontSize: '1.1rem',
          lineHeight: 1,
          cursor: 'pointer',
          padding: '0 0.25rem',
        }}
      >
        ×
      </button>
    </div>
  )
}
