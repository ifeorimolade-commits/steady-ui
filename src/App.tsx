import { useState } from 'react'
import { Button, Card, Input } from '.'

/** Small demo page for `npm run dev`. The full docs are in Storybook. */
export default function App() {
  const [name, setName] = useState('')

  return (
    <main style={{ display: 'grid', justifyItems: 'start', gap: 'var(--space-5)', padding: 'var(--space-6)' }}>
      <h1 style={{ margin: 0, fontFamily: 'var(--font-sans)', color: 'var(--color-text)' }}>Steady UI</h1>
      <h2 style={{ margin: 0, fontFamily: 'var(--font-sans)', color: 'var(--color-text)' }}>Try it</h2>
      <Input label="Your name" value={name} onChange={(event) => setName(event.target.value)} />
      <Card title={name ? `Hello, ${name}` : 'Hello'} body="This card updates as you type." />
      <Button label="Clear name" variant="secondary" disabled={!name} onClick={() => setName('')} />
    </main>
  )
}
