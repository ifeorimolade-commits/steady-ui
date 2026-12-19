import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { Button } from './Button'

const meta = preview.meta({
  component: Button,
  tags: ['autodocs'],
  args: { label: 'Save changes', onClick: fn() },
})

export const Primary = meta.story({
  args: { variant: 'primary' },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button')).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
})

export const Secondary = meta.story({
  args: { variant: 'secondary', label: 'Preview' },
})

export const Ghost = meta.story({
  args: { variant: 'ghost', label: 'Cancel' },
})

export const Sizes = meta.story({
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
      <Button {...args} size="sm" label="Small" />
      <Button {...args} size="md" label="Medium" />
      <Button {...args} size="lg" label="Large" />
    </div>
  ),
})

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button')).toBeDisabled()
  },
})

export const Loading = meta.story({
  args: { loading: true, label: 'Saving changes' },
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Saving changes' })
    await expect(button).toHaveAttribute('aria-busy', 'true')
    await userEvent.tab()
    await expect(button).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onClick).not.toHaveBeenCalled()
  },
})
