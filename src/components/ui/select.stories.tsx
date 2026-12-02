import type { Meta, StoryObj } from '@storybook/react-vite'
import { FormField } from './form-field'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from './select'

const meta = {
  title: 'UI/Select',
  component: Select,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

const items = (
  <SelectContent>
    <SelectGroup>
      <SelectLabel>Trades</SelectLabel>
      <SelectItem value="electrical">Electrical</SelectItem>
      <SelectItem value="hvac">HVAC</SelectItem>
      <SelectItem value="plumbing">Plumbing</SelectItem>
    </SelectGroup>
    <SelectSeparator />
    <SelectItem value="other">Other</SelectItem>
    <SelectItem value="roofing" disabled>
      Roofing (coming soon)
    </SelectItem>
  </SelectContent>
)

export const Default: Story = {
  render: (args) => (
    <div className="w-64">
      <Select {...args}>
        <SelectTrigger aria-label="Trade">
          <SelectValue placeholder="Select a trade" />
        </SelectTrigger>
        {items}
      </Select>
    </div>
  ),
}

export const WithValue: Story = {
  args: { defaultValue: 'hvac' },
  render: Default.render,
}

export const Open: Story = {
  args: { defaultOpen: true },
  // While open, Radix aria-hides everything outside the listbox, including Storybook's
  // own root, which axe flags. That is the intended modal behavior, not a defect.
  parameters: { a11y: { config: { rules: [{ id: 'aria-hidden-focus', enabled: false }] } } },
  render: Default.render,
}

export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'electrical' },
  render: Default.render,
}

export const InFormFieldWithError: Story = {
  render: (args) => (
    <div className="w-64">
      <Select {...args}>
        <FormField label="Trade" required error="Choose a trade">
          <SelectTrigger>
            <SelectValue placeholder="Select a trade" />
          </SelectTrigger>
        </FormField>
        {items}
      </Select>
    </div>
  ),
}
