import { useState } from 'react'
import './ExpenseTable.css'
import { useFilter } from '../hooks/useFilter'
import ContextMenu from './ContextMenu'

export default function ExpenseTable({
  expenses,
  setExpenses,
  setExpense,
  editableRow,
  setEditableRow
}) {
  const [setQuery, filteredData] = useFilter(expenses, (data) => data.category)

  const total = filteredData.reduce((accumulator, current) => 
    accumulator + parseFloat(current.amount || 0), 0)

  const [menuPosition, setMenuPosition] = useState({})
  const [rowId, setRowId] = useState('')
  const [deletingRows, setDeletingRows] = useState(new Set())
  const [sortOrder, setSortOrder] = useState(null)

  const handleRightClick = (e, id) => {
    e.preventDefault()
    setMenuPosition({ left: e.clientX + 5, top: e.clientY + 5 })
    setRowId(id)
  }

  const handleDeleteWithAnimation = (id) => {
    setDeletingRows(prev => new Set(prev).add(id))
    setTimeout(() => {
      setExpenses((prev) => prev.filter((expense) => expense.id !== id))
      setDeletingRows(prev => {
        const next = new Set(prev)
        next.delete(id)
        return next
      })
    }, 400)
  }

  const handleSort = (order) => {
    setSortOrder(order === sortOrder ? null : order)
  }

  const sortedData = [...filteredData].sort((a, b) => {
    if (sortOrder === 'asc') {
      return parseFloat(a.amount || 0) - parseFloat(b.amount || 0)
    } else if (sortOrder === 'desc') {
      return parseFloat(b.amount || 0) - parseFloat(a.amount || 0)
    }
    return 0
  })

  const displayData = sortOrder ? sortedData : filteredData

  return (
    <>
      <ContextMenu
        menuPosition={menuPosition}
        setMenuPosition={setMenuPosition}
        setExpenses={setExpenses}
        expenses={expenses}
        rowId={rowId}
        setExpense={setExpense}
        editableRow={editableRow}
        setEditableRow={setEditableRow}
        onDelete={handleDeleteWithAnimation}
      />

      <table className="expense-table" onContextMenu={(e) => e.preventDefault()}>
        <thead>
          <tr>
            <th>Title</th>
            <th>
              <select onChange={(e) => setQuery(e.target.value)}>
                <option value="">All</option>
                <option value="Grocery">Grocery</option>
                <option value="Clothes">Clothes</option>
                <option value="Bills">Bills</option>
                <option value="Education">Education</option>
                <option value="Medicine">Medicine</option>
              </select>
            </th>
            <th className="amount-column">
              <div>
                <span>Amount</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="12"
                  height="12"
                  viewBox="0 0 384 512"
                  className={`arrow up-arrow ${sortOrder === 'asc' ? 'active' : ''}`}
                  onClick={() => handleSort('asc')}
                >
                  <title>Ascending</title>
                  <path d="M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 141.2V448c0 17.7 14.3 32 32 32s32-14.3 32-32V141.2L329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z" />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="12"
                  height="12"
                  viewBox="0 0 384 512"
                  className={`arrow down-arrow ${sortOrder === 'desc' ? 'active' : ''}`}
                  onClick={() => handleSort('desc')}
                >
                  <title>Descending</title>
                  <path d="M169.4 470.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 370.8 224 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 306.7L54.6 265.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z" />
                </svg>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          {displayData.map(({ id, title, category, amount }) => (
            <tr 
              key={id} 
              onContextMenu={(e) => handleRightClick(e, id)}
              className={deletingRows.has(id) ? 'fade-out' : ''}
            >
              <td>{title}</td>
              <td>{category}</td>
              <td>₹{parseFloat(amount || 0).toFixed(2)}</td>
            </tr>
          ))}
          <tr>
            <th>Total</th>
            <th></th>
            <th>₹{total.toFixed(2)}</th>
          </tr>
        </tbody>
      </table>
    </>
  )
}