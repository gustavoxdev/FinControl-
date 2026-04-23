import { useEffect, useState } from 'react'
import Cards from '../components/Cards'
import DashboardHeader from '../components/DashboardHeader'
import FeedbackMessage from '../components/FeedbackMessage'
import LoadingState from '../components/LoadingState'
import Navbar from '../components/Navbar'
import SummaryChart from '../components/SummaryChart'
import TransactionModal from '../components/TransactionModal'
import TransactionTable from '../components/TransactionTable'
import {
  createTransaction,
  deleteTransaction,
  fetchTransactions,
  updateTransaction,
} from '../services/TransactionsService'
import { formatDisplayDate, formatInputDate } from '../utils/Formatters'
import {
  buildSummaryCards,
  buildTransactionPayload,
  getDefaultTransactionForm,
} from '../utils/Transactions'

function Dashboard() {
  const [transactions, setTransactions] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTransactionId, setEditingTransactionId] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [formData, setFormData] = useState(getDefaultTransactionForm())

  useEffect(() => {
    async function loadTransactions() {
      try {
        setIsLoading(true)
        setErrorMessage('')
        setSuccessMessage('')
        const data = await fetchTransactions()
        setTransactions(data)
      } catch (error) {
        setErrorMessage(error.message)
      } finally {
        setIsLoading(false)
      }
    }

    loadTransactions()
  }, [])

  const summaryCards = buildSummaryCards(transactions)

  function resetFormState() {
    setEditingTransactionId(null)
    setFormData(getDefaultTransactionForm())
  }

  function openModal() {
    resetFormState()
    setIsModalOpen(true)
  }

  function closeModal() {
    setIsModalOpen(false)
    resetFormState()
  }

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const payload = buildTransactionPayload(formData, formatDisplayDate)

    if (!payload) {
      return
    }

    try {
      setErrorMessage('')
      setSuccessMessage('')
      setIsSaving(true)

      if (editingTransactionId !== null) {
        const updatedTransaction = await updateTransaction(editingTransactionId, payload)

        setTransactions((currentTransactions) =>
          currentTransactions.map((transaction) =>
            transaction.id === editingTransactionId ? updatedTransaction : transaction,
          ),
        )
        setSuccessMessage('Transacao atualizada com sucesso.')
      } else {
        const newTransaction = await createTransaction(payload)

        setTransactions((currentTransactions) => [
          newTransaction,
          ...currentTransactions,
        ])
        setSuccessMessage('Transacao criada com sucesso.')
      }

      closeModal()
    } catch (error) {
      setErrorMessage(error.message)
    } finally {
      setIsSaving(false)
    }
  }

  async function handleDelete(transactionId) {
    const shouldDelete = window.confirm(
      'Tem certeza que deseja deletar esta transacao?',
    )

    if (!shouldDelete) {
      return
    }

    try {
      setErrorMessage('')
      setSuccessMessage('')
      await deleteTransaction(transactionId)

      setTransactions((currentTransactions) =>
        currentTransactions.filter((transaction) => transaction.id !== transactionId),
      )
      setSuccessMessage('Transacao removida com sucesso.')
    } catch (error) {
      setErrorMessage(error.message)
    }
  }

  function handleEdit(transaction) {
    setEditingTransactionId(transaction.id)
    setFormData({
      name: transaction.name,
      amount: Math.abs(transaction.amount).toString(),
      type: transaction.type,
      date: formatInputDate(transaction.date),
    })
    setIsModalOpen(true)
  }

  return (
    <main className="dashboard" id="dashboard">
      <Navbar />

      <section className="dashboard__content">
        <div className="dashboard__section">
          <DashboardHeader onCreateTransaction={openModal} />
          <FeedbackMessage type="error">{errorMessage}</FeedbackMessage>
          <FeedbackMessage type="success">{successMessage}</FeedbackMessage>
          <Cards items={summaryCards} />
        </div>

        <div className="dashboard__section">
          <SummaryChart items={summaryCards} />
        </div>

        <div className="dashboard__section" id="transacoes">
          {isLoading ? (
            <LoadingState message="Carregando transacoes..." />
          ) : (
            <TransactionTable
              transactions={transactions}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </div>
      </section>

      {isModalOpen ? (
        <TransactionModal
          formData={formData}
          isEditing={editingTransactionId !== null}
          isSaving={isSaving}
          onChange={handleChange}
          onClose={closeModal}
          onSubmit={handleSubmit}
        />
      ) : null}
    </main>
  )
}

export default Dashboard
