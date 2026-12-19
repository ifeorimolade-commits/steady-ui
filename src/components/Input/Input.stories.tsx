import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { Input } from './Input'
import type { InputProps } from './Input'

/** Holds the value, so the stories can be typed in. */
function ControlledInput({ value: initialValue = '', onChange, ...props }: InputProps) {
  const [value, setValue] = useState(initialValue)
  return (
    <Input
      {...props}
      value={value}
      onChange={(event) => {
        setValue(event.target.value)
        onChange?.(event)
      }}
    />
  )
}

const meta = preview.meta({
  component: Input,
  tags: ['autodocs'],
  args: { label: 'Full name', value: '', onChange: fn() },
  render: (args) => <ControlledInput {...args} />,
})

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText('Full name')
    await userEvent.type(input, 'Ada')
    await expect(input).toHaveValue('Ada')
    await expect(args.onChange).toHaveBeenCalledTimes(3)
  },
})

export const WithHint = meta.story({
  args: {
    label: 'Work email',
    type: 'email',
    hint: 'We only use this to send receipts.',
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Work email')).toHaveAccessibleDescription(
      'We only use this to send receipts.',
    )
  },
})

export const WithError = meta.story({
  args: {
    label: 'Work email',
    type: 'email',
    value: 'dana@',
    hint: 'We only use this to send receipts.',
    error: 'Enter a full address, like dana@example.com.',
  },
  play: async ({ canvas }) => {
    const input = canvas.getByLabelText('Work email')
    await expect(input).toBeInvalid()
    await expect(input).toHaveAccessibleDescription(
      'We only use this to send receipts. Error: Enter a full address, like dana@example.com.',
    )
  },
})

export const Required = meta.story({
  args: { required: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox')).toBeRequired()
  },
})

export const Disabled = meta.story({
  args: { label: 'Account ID', value: 'ST 40817', disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Account ID')).toBeDisabled()
  },
})
