import type { Meta, StoryObj } from '@storybook/react-vite'
import { AlertCircle, CheckCircle2, Info, TriangleAlert } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from './alert'

const meta = {
  title: 'UI/Alert',
  component: Alert,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['default', 'destructive', 'success', 'warning'] },
  },
  decorators: [(Story) => <div className="w-96"><Story /></div>],
} satisfies Meta<typeof Alert>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <Alert {...args}>
      <Info />
      <AlertTitle>Heads up</AlertTitle>
      <AlertDescription>Quotes expire after 30 days unless you change it in settings.</AlertDescription>
    </Alert>
  ),
}

export const Destructive: Story = {
  args: { variant: 'destructive' },
  render: (args) => (
    <Alert {...args}>
      <AlertCircle />
      <AlertTitle>Could not send the quote</AlertTitle>
      <AlertDescription>The client&apos;s email address looks invalid.</AlertDescription>
    </Alert>
  ),
}

export const Success: Story = {
  args: { variant: 'success' },
  render: (args) => (
    <Alert {...args}>
      <CheckCircle2 />
      <AlertTitle>Quote approved</AlertTitle>
    </Alert>
  ),
}

export const Warning: Story = {
  args: { variant: 'warning' },
  render: (args) => (
    <Alert {...args}>
      <TriangleAlert />
      <AlertTitle>Unsaved changes</AlertTitle>
      <AlertDescription>Save the draft before leaving.</AlertDescription>
    </Alert>
  ),
}

export const TitleOnlyNoIcon: Story = {
  render: (args) => (
    <Alert {...args}>
      <AlertTitle>This is a preview of what your client will see.</AlertTitle>
    </Alert>
  ),
}
