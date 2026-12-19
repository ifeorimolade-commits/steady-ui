import { useId } from 'react'
import { Button } from '../Button'
import type { ButtonProps } from '../Button'
import './Card.css'

export interface CardProps {
  /** Heading of the card, and the accessible name of its article. */
  title: string
  /** Main text of the card. */
  body: string
  /** Text of the action button. Leave it out for a card with no action. */
  actionLabel?: string
  /** Called when the action button is activated. */
  onAction?: ButtonProps['onClick']
}

/** Groups a title, a short text and an optional action. */
export function Card({ title, body, actionLabel, onAction }: CardProps) {
  const titleId = useId()

  return (
    <article className="card" aria-labelledby={titleId}>
      <h3 className="card__title" id={titleId}>
        {title}
      </h3>
      <p className="card__body">{body}</p>
      {actionLabel && (
        <div className="card__action">
          <Button label={actionLabel} variant="secondary" onClick={onAction} />
        </div>
      )}
    </article>
  )
}
