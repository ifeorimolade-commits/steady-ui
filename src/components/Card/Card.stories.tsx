import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { Card } from './Card'

const meta = preview.meta({
  component: Card,
  tags: ['autodocs'],
  args: {
    title: 'Weekly summary',
    body: 'Your team closed 37 tickets this week, 6 more than last week.',
  },
})

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('article', { name: 'Weekly summary' })).toBeVisible()
    await expect(canvas.queryByRole('button')).not.toBeInTheDocument()
  },
})

export const WithAction = meta.story({
  args: { actionLabel: 'View summary', onAction: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'View summary' }))
    await expect(args.onAction).toHaveBeenCalledOnce()
  },
})

export const LongContent = meta.story({
  args: {
    title: 'Changes to how shared workspaces handle archived projects and their files',
    body: 'Archived projects stay searchable for 90 days. After that, their files move to long term storage and take up to a day to restore. Workspace owners get an email a week before anything moves, and can keep a project active from its settings page at any time.',
    actionLabel: 'Read the full policy',
    onAction: fn(),
  },
})
