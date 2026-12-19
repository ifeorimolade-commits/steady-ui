import { useId } from 'react'
import type { ChangeEventHandler } from 'react'
import './Input.css'

export interface InputProps {
  /** Visible label, tied to the input. */
  label: string
  /** Extra help shown under the label and read out with the input. */
  hint?: string
  /** Error message. When set, the input is marked as invalid. */
  error?: string
  /** Kind of text the input accepts. */
  type?: 'text' | 'email' | 'password' | 'search' | 'tel' | 'url' | 'number'
  /** Current value. Pass it together with `onChange`. */
  value?: string
  /** Called each time the value changes. */
  onChange?: ChangeEventHandler<HTMLInputElement>
  /** Marks the input as required, in text and for assistive technology. */
  required?: boolean
  /** Turns the input off and removes it from the tab order. */
  disabled?: boolean
}

/** A single line text field with a label, an optional hint and an error message. */
export function Input({
  label,
  hint,
  error,
  type = 'text',
  value,
  onChange,
  required = false,
  disabled = false,
}: InputProps) {
  const id = useId()
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(' ')

  return (
    <div className="input">
      <label className="input__label" htmlFor={id}>
        {label}
        {required && <span className="input__required"> (required)</span>}
      </label>
      {hint && (
        <p className="input__hint" id={hintId}>
          {hint}
        </p>
      )}
      <input
        className="input__control"
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        aria-describedby={describedBy || undefined}
        aria-invalid={error ? true : undefined}
      />
      {error && (
        <p className="input__error" id={errorId}>
          <strong>Error:</strong> {error}
        </p>
      )}
    </div>
  )
}
