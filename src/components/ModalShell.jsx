import { useEffect, useRef } from 'react'
import { useFocusTrap } from '../hooks/useFocusTrap'

export default function ModalShell({
  open,
  onClose,
  side = 'center',
  labelledBy,
  children,
  className = '',
}) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  useFocusTrap(open, dialogRef)

  useEffect(() => {
    if (!open) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return undefined
    const handleCancel = (event) => {
      event.preventDefault()
      onClose()
    }
    dialog.addEventListener('cancel', handleCancel)
    return () => dialog.removeEventListener('cancel', handleCancel)
  }, [onClose])

  const handleClick = (event) => {
    if (event.target === dialogRef.current) {
      onClose()
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className={`modal-shell ${className}`}
      data-side={side}
      aria-labelledby={labelledBy}
      onClick={handleClick}
    >
      <div className="modal-panel">{children}</div>
    </dialog>
  )
}
