import { useEffect, useRef } from 'react'

export function useFocusTrap(open) {
  const focusableRefs = useRef([])
  const lastFocusedRef = useRef(document.activeElement)

  useEffect(() => {
    if (!open) return

    // Store the element that had focus before the modal opened
    lastFocusedRef.current = document.activeElement

    // Find all focusable elements within the modal
    const dialog = document.querySelector('.modal-shell')
    if (!dialog) return

    focusableRefs.current = dialog.querySelectorAll(
      'a[href], button, [role="textbox"], [contenteditable]:not([contenteditable="false"])'
    )

    // Force focus to first focusable element
    if (focusableRefs.current.length > 0) {
      focusableRefs.current[0].focus()
    }

    return () => {
      // Return focus to the element that had focus before the modal opened
      if (lastFocusedRef.current) {
        lastFocusedRef.current.focus()
      }
    }
  }, [open])
}