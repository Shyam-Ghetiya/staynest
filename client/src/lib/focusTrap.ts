import { useEffect } from 'react'

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

function isVisible(el: HTMLElement) {
  return el.offsetParent !== null || el === document.activeElement
}

function focusableIn(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(isVisible)
}

/**
 * Traps Tab/Shift+Tab inside `containerRef` while `active` is true, so keyboard focus
 * can never escape into the page behind an open dialog. Pass `active: false` when a
 * dialog is temporarily covered by another (e.g. Photo Tour while the Lightbox is open)
 * so only the topmost dialog traps focus.
 */
export function useFocusTrap<T extends HTMLElement>(containerRef: React.RefObject<T | null>, active: boolean) {
  useEffect(() => {
    if (!active) return
    const container = containerRef.current
    if (!container) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return
      const focusable = focusableIn(container)
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const current = document.activeElement

      if (!container.contains(current)) {
        e.preventDefault()
        first.focus()
      } else if (e.shiftKey && current === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && current === last) {
        e.preventDefault()
        first.focus()
      }
    }

    container.addEventListener('keydown', onKeyDown)
    return () => container.removeEventListener('keydown', onKeyDown)
  }, [active, containerRef])
}

/**
 * A small trigger stack so nested overlays (Photo Tour → Lightbox) restore focus to the
 * correct element: one level back (`popTrigger`) or all the way to the original trigger
 * (`closeAllTriggers`), matching the reference's "closing restores focus to the trigger".
 */
const triggerStack: HTMLElement[] = []

export function pushTrigger(): void {
  const el = document.activeElement
  if (el instanceof HTMLElement) triggerStack.push(el)
}

export function popTrigger(): void {
  const el = triggerStack.pop()
  el?.focus()
}

export function closeAllTriggers(): void {
  const origin = triggerStack[0]
  triggerStack.length = 0
  origin?.focus()
}

export function clearTriggers(): void {
  closeAllTriggers()
}
