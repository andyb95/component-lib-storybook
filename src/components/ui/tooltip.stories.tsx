import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within, screen } from 'storybook/test'
import { Info } from 'lucide-react'
import { Button } from './button'
import { Tooltip, TooltipContent, TooltipTrigger } from './tooltip'

const meta = {
  title: 'UI/Tooltip',
  component: Tooltip,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Tooltip>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <Tooltip {...args}>
      <TooltipTrigger asChild>
        <Button variant="outline" size="icon" aria-label="Tax info">
          <Info />
        </Button>
      </TooltipTrigger>
      <TooltipContent>Tax is calculated on the selected items only.</TooltipContent>
    </Tooltip>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.tab()
    await expect(within(canvasElement).getByRole('button', { name: 'Tax info' })).toHaveFocus()
    await expect(await screen.findByRole('tooltip')).toHaveTextContent('Tax is calculated')
  },
}

export const Open: Story = {
  args: { defaultOpen: true },
  render: Default.render,
}

export const Sides: Story = {
  render: () => (
    <div className="flex gap-4 p-12">
      {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
        <Tooltip key={side} defaultOpen>
          <TooltipTrigger asChild>
            <Button variant="outline">{side}</Button>
          </TooltipTrigger>
          <TooltipContent side={side}>On the {side}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  ),
}
