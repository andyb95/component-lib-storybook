import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within, screen, waitFor } from 'storybook/test'
import { Button } from './button'
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from './sheet'

const meta = {
  title: 'UI/Sheet',
  component: SheetContent,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    side: { control: 'select', options: ['right', 'left', 'top', 'bottom'] },
    fullScreenOnMobile: { control: 'boolean' },
  },
  args: { side: 'right', fullScreenOnMobile: false },
  render: (args) => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open sheet</Button>
      </SheetTrigger>
      <SheetContent {...args}>
        <SheetHeader>
          <SheetTitle>Templates</SheetTitle>
          <SheetDescription>Start a quote from a saved template.</SheetDescription>
        </SheetHeader>
        <SheetBody className="space-y-2">
          {['Panel upgrade', 'EV charger install', 'Furnace tune-up'].map((t) => (
            <p key={t} className="rounded-md border px-3 py-2 text-sm">
              {t}
            </p>
          ))}
        </SheetBody>
        <SheetFooter>
          <Button>Create template</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
} satisfies Meta<typeof SheetContent>

export default meta
type Story = StoryObj<typeof meta>

export const Right: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Open sheet' }))
    const sheet = await screen.findByRole('dialog', { name: 'Templates' })
    await waitFor(() => expect(sheet).toBeVisible())
    await userEvent.click(screen.getByRole('button', { name: 'Close' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
}

export const Left: Story = { args: { side: 'left' } }

export const Bottom: Story = { args: { side: 'bottom' } }

export const Top: Story = { args: { side: 'top' } }

export const FullScreenOnMobile: Story = {
  args: { fullScreenOnMobile: true },
  globals: { viewport: { value: 'mobile1' } },
}
