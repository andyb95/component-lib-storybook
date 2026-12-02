import type * as React from 'react'
import { Toaster as Sonner, toast, type ToasterProps } from 'sonner'

/**
 * Mount once near the root of the app, then trigger toasts with `toast('Saved')`,
 * `toast.success(...)` or `toast.error(...)`.
 */
function Toaster({ theme = 'system', ...props }: ToasterProps) {
  return (
    <Sonner
      theme={theme}
      className="toaster group"
      style={
        {
          '--normal-bg': 'var(--popover)',
          '--normal-text': 'var(--popover-foreground)',
          '--normal-border': 'var(--border)',
          '--border-radius': 'var(--radius)',
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { Toaster, toast }
export type { ToasterProps }
