import * as React from 'react'
import { Loader2 } from 'lucide-react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const spinnerVariants = cva('animate-spin motion-reduce:animate-[spin_1.5s_linear_infinite] shrink-0', {
  variants: {
    size: {
      sm: 'size-3',
      default: 'size-4',
      lg: 'size-6',
      xl: 'size-8',
    },
  },
  defaultVariants: { size: 'default' },
})

export interface SpinnerProps
  extends Omit<React.SVGProps<SVGSVGElement>, 'ref'>,
    VariantProps<typeof spinnerVariants> {
  /**
   * Accessible label announced to screen readers. Pass `null` when the spinner is
   * decorative, e.g. inside a button that already has a text label.
   */
  label?: string | null
}

function Spinner({ className, size, label = 'Loading', ...props }: SpinnerProps) {
  const decorative = label === null
  return (
    <Loader2
      role={decorative ? undefined : 'status'}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative ? true : undefined}
      className={cn(spinnerVariants({ size }), className)}
      {...props}
    />
  )
}

export { Spinner, spinnerVariants }
