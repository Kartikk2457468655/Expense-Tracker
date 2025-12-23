import { useState } from 'react'
import './App.css'
import './components/Header.css'
import './components/SummarySection.css'
import ExpenseForm from './components/ExpenseForm'
import ExpenseTable from './components/ExpenseTable'
import expenseData from './expenseData'

function App() {
  const [expenses, setExpenses] = useState(expenseData)
  const [editableRow, setEditableRow] = useState('')
  const [expense, setExpense] = useState({
    title: '',
    category: '',
    amount: '',
  })

  const totalExpenses = expenses.reduce((sum, exp) => sum + parseFloat(exp.amount || 0), 0)
  const expenseCount = expenses.length

  return (
    <>
      <header className="header">
        <h1>Expense Tracker</h1>
      </header>
      <main>
        <div className="summary-section">
          <h3>Summary</h3>
          <div className="summary-stats">
            <div className="summary-stat">
              <div className="summary-stat-label">Total Expenses</div>
              <div className="summary-stat-value">₹{totalExpenses.toFixed(2)}</div>
            </div>
            <div className="summary-stat">
              <div className="summary-stat-label">Number of Items</div>
              <div className="summary-stat-value">{expenseCount}</div>
            </div>
          </div>
        </div>

        <div className="expense-tracker">
          <div className="expense-form-wrapper">
            <ExpenseForm
              setExpenses={setExpenses}
              setExpense={setExpense}
              expense={expense}
              setEditableRow={setEditableRow}
              editableRow={editableRow}
            />
          </div>

          <div className="table-section">
            <h2>Expense List</h2>
            <ExpenseTable
              expenses={expenses}
              setExpenses={setExpenses}
              setExpense={setExpense}
              expense={expense}
              setEditableRow={setEditableRow}
              editableRow={editableRow}
            />
          </div>
        </div>
      </main>
    </>
  )
}

export default App