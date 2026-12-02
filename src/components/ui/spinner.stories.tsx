import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './button'
import { Spinner } from './spinner'

const meta = {
  title: 'UI/Spinner',
  component: Spinner,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: { size: { control: 'select', options: ['sm', 'default', 'lg', 'xl'] } },
} satisfies Meta<typeof Spinner>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Spinner size="sm" />
      <Spinner />
      <Spinner size="lg" />
      <Spinner size="xl" />
    </div>
  ),
}

export const InButton: Story = {
  render: () => (
    <Button disabled>
      <Spinner label={null} />
      Saving…
    </Button>
  ),
}

export const Muted: Story = { args: { size: 'xl', className: 'text-muted-foreground' } }
