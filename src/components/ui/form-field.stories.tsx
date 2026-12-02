import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { FormField } from './form-field'
import { Input } from './input'
import { Textarea } from './textarea'

const meta = {
  title: 'UI/FormField',
  component: FormField,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  decorators: [(Story) => <div className="w-80"><Story /></div>],
  args: { label: 'Client email', children: <Input type="email" placeholder="client@example.com" /> },
} satisfies Meta<typeof FormField>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithHint: Story = {
  args: { hint: 'The quote link is sent to this address.' },
}

export const Required: Story = { args: { required: true } }

export const WithError: Story = {
  args: { required: true, hint: 'The quote link is sent to this address.', error: 'Enter a valid email address' },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByLabelText(/Client email/)
    await expect(input).toHaveAttribute('aria-invalid', 'true')
    await expect(input).toHaveAccessibleDescription(/sent to this address.*Enter a valid email/)
  },
}

export const HiddenLabel: Story = { args: { hideLabel: true } }

export const WithTextarea: Story = {
  args: { label: 'Notes', hint: 'Shown at the bottom of the quote.', children: <Textarea /> },
}
