import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './button'
import { Toaster, toast } from './toast'

const meta = {
  title: 'UI/Toast',
  component: Toaster,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Toaster>

export default meta
type Story = StoryObj<typeof meta>

export const Variants: Story = {
  render: (args) => (
    <>
      <Toaster {...args} />
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => toast('Draft saved')}>
          Default
        </Button>
        <Button variant="outline" onClick={() => toast.success('Quote sent to client')}>
          Success
        </Button>
        <Button variant="outline" onClick={() => toast.error('Could not send the quote')}>
          Error
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast('Quote deleted', { description: 'Q-1042 was removed.', action: { label: 'Undo', onClick: () => {} } })
          }
        >
          With action
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast.promise(new Promise((r) => setTimeout(r, 1500)), {
              loading: 'Sending…',
              success: 'Sent',
              error: 'Failed',
            })
          }
        >
          Promise
        </Button>
      </div>
    </>
  ),
}

export const Dark: Story = {
  args: { theme: 'dark' },
  render: Variants.render,
}
