import { useEffect, useRef } from 'react'
import './ContextMenu.css'

export default function ContextMenu({
  menuPosition,
  setMenuPosition,
  setExpenses,
  expenses,
  rowId,
  setExpense,
  setEditableRow,
  onDelete,
}) {
  const menuRef = useRef()

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuPosition({})
      }
    }

    if (menuPosition.left) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [menuPosition, setMenuPosition])

  const handleDelete = () => {
    if (onDelete) {
      onDelete(rowId)
    } else {
      setExpenses((prev) => prev.filter((expense) => expense.id !== rowId))
    }
    setMenuPosition({})
  }

  const handleEdit = () => {
    setMenuPosition({})
    const expenseToEdit = expenses.find((exp) => exp.id === rowId)
    if (expenseToEdit) {
      const { title, category, amount } = expenseToEdit
      setExpense({ title, category, amount })
      setEditableRow(rowId)
    }
  }

  if (!menuPosition.left) return null

  return (
    <div className="context-menu" style={menuPosition} ref={menuRef}>
      <div onClick={handleEdit}>Edit</div>
      <div onClick={handleDelete}>Delete</div>
    </div>
  )
}


