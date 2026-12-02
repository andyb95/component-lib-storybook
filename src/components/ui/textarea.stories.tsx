import type { Meta, StoryObj } from '@storybook/react-vite'
import { Textarea } from './textarea'

const meta = {
  title: 'UI/Textarea',
  component: Textarea,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { 'aria-label': 'Notes', placeholder: 'Additional notes or terms...' },
  decorators: [(Story) => <div className="w-80"><Story /></div>],
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithValue: Story = {
  args: { defaultValue: 'Payment due within 30 days.\nPrices valid for 14 days.' },
}

export const Disabled: Story = { args: { disabled: true, defaultValue: 'Read only' } }

export const Invalid: Story = { args: { 'aria-invalid': true, defaultValue: 'Too long' } }

export const NoResize: Story = { args: { className: 'min-h-24 resize-none' } }
