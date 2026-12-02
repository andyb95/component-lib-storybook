import type * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Mail, Loader2, ChevronRight } from 'lucide-react'
import { Button } from './button'

const meta = {
  title: 'UI/Button',
  component: Button,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link', 'brand'],
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg', 'icon', 'touch', 'icon-touch'],
    },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { children: 'Button' },
}

export const Destructive: Story = {
  args: { variant: 'destructive', children: 'Delete' },
}

export const Outline: Story = {
  args: { variant: 'outline', children: 'Outline' },
}

export const Secondary: Story = {
  args: { variant: 'secondary', children: 'Secondary' },
}

export const Ghost: Story = {
  args: { variant: 'ghost', children: 'Ghost' },
}

export const Link: Story = {
  args: { variant: 'link', children: 'Link' },
}

export const WithIcon: Story = {
  args: { children: <><Mail /> Login with Email</> },
}

export const Loading: Story = {
  args: { disabled: true, children: <><Loader2 className="animate-spin" /> Please wait</> },
}

export const IconOnly: Story = {
  args: { size: 'icon', variant: 'outline', 'aria-label': 'Next', children: <ChevronRight /> },
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button>Default</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
    </div>
  ),
}

export const Brand: Story = {
  args: { variant: 'brand', children: 'Approve Quote' },
}

/** The brand token re-themes branded surfaces, e.g. a business's public quote page. */
export const BrandOverride: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      {['#0f766e', '#b91c1c', '#1d4ed8'].map((brand) => (
        <div key={brand} style={{ '--brand': brand, '--brand-foreground': '#ffffff' } as React.CSSProperties}>
          <Button variant="brand">Approve Quote ({brand})</Button>
        </div>
      ))}
    </div>
  ),
}

/** 44px touch targets for mobile-first screens. */
export const Touch: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Button size="touch">Save Draft</Button>
      <Button size="icon-touch" variant="outline" aria-label="Next">
        <ChevronRight />
      </Button>
    </div>
  ),
}
