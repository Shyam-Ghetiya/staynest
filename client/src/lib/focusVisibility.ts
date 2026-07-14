/**
 * Shows focus outlines only when the user is navigating by keyboard.
 * We add `kbd-nav` to <body> on Tab and strip it on any pointer press;
 * focus-ring styles in index.css are scoped to `body.kbd-nav ...`.
 */
export function initFocusVisibility(): void {
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Tab') document.body.classList.add('kbd-nav')
  }
  const onPointer = () => document.body.classList.remove('kbd-nav')

  window.addEventListener('keydown', onKey)
  window.addEventListener('mousedown', onPointer)
}
