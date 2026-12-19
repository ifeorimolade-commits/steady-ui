import type { MouseEventHandler } from 'react'
import './Button.css'

export interface ButtonProps {
  /** Text shown inside the button, and its accessible name. */
  label: string
  /** Visual emphasis. Use one primary button per view. */
  variant?: 'primary' | 'secondary' | 'ghost'
  /** Padding and text size. */
  size?: 'sm' | 'md' | 'lg'
  /** Turns the button off and removes it from the tab order. */
  disabled?: boolean
  /** Shows a spinner and ignores clicks, while keeping keyboard focus. */
  loading?: boolean
  /** Called when the button is activated by mouse, touch or keyboard. */
  onClick?: MouseEventHandler<HTMLButtonElement>
}

/** Triggers an action, such as saving a form or opening a dialog. */
export function Button({
  label,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  onClick,
}: ButtonProps) {
  return (
    <button
      type="button"
      className={`button button--${variant} button--${size}`}
      disabled={disabled}
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      onClick={loading ? undefined : onClick}
    >
      {loading && <span className="button__spinner" aria-hidden="true" />}
      {label}
    </button>
  )
}
