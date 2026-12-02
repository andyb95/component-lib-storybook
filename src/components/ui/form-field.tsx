import * as React from 'react'
import { cn } from '@/lib/utils'
import { Label } from './label'

export interface FormFieldProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  label: React.ReactNode
  /** Helper text shown under the control. */
  hint?: React.ReactNode
  /** Error message. When set, the control is marked aria-invalid and the message is announced. */
  error?: React.ReactNode
  required?: boolean
  /** Visually hide the label but keep it for screen readers. */
  hideLabel?: boolean
  /** Id for the control. Generated when omitted. */
  htmlFor?: string
  /**
   * A single form control (Input, Textarea, SelectTrigger, ...). It receives `id`,
   * `aria-describedby`, `aria-invalid` and `aria-required`.
   */
  children: React.ReactElement<Record<string, unknown>>
}

function FormField({
  label,
  hint,
  error,
  required,
  hideLabel,
  htmlFor,
  className,
  children,
  ...props
}: FormFieldProps) {
  const generatedId = React.useId()
  const id = htmlFor ?? generatedId
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const existing = children.props['aria-describedby'] as string | undefined
  const describedBy = [existing, hintId, errorId].filter(Boolean).join(' ') || undefined

  const control = React.cloneElement(children, {
    id,
    'aria-describedby': describedBy,
    'aria-invalid': error ? true : children.props['aria-invalid'],
    'aria-required': required || children.props['aria-required'],
  })

  return (
    <div data-slot="form-field" className={cn('grid gap-1.5', className)} {...props}>
      <Label htmlFor={id} className={cn('gap-1', hideLabel && 'sr-only')}>
        {label}
        {required && (
          <span aria-hidden="true" className="text-destructive">
            *
          </span>
        )}
      </Label>
      {control}
      {hint && (
        <p id={hintId} className="text-xs text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

export { FormField }
