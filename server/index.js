import express from 'express'
import { transactions as mockTransactions } from '../src/data/MockData.js'

const app = express()
const PORT = process.env.PORT || 3002

app.use(express.json())

let transactions = mockTransactions.map((transaction) => ({ ...transaction }))

function normalizeTransactionPayload(payload) {
  const amount = Number(payload.amount)

  if (
    !payload.name ||
    !payload.date ||
    !['income', 'expense'].includes(payload.type) ||
    Number.isNaN(amount)
  ) {
    return null
  }

  return {
    name: payload.name,
    amount: payload.type === 'expense' ? -Math.abs(amount) : Math.abs(amount),
    type: payload.type,
    date: payload.date,
  }
}

app.get('/transactions', (_request, response) => {
  response.json(transactions)
})

app.post('/transactions', (request, response) => {
  const transactionData = normalizeTransactionPayload(request.body)

  if (!transactionData) {
    response.status(400).json({ message: 'Invalid transaction payload.' })
    return
  }

  const newTransaction = {
    id: Math.max(0, ...transactions.map((transaction) => transaction.id)) + 1,
    ...transactionData,
  }

  transactions = [newTransaction, ...transactions]
  response.status(201).json(newTransaction)
})

app.put('/transactions/:id', (request, response) => {
  const transactionId = Number(request.params.id)
  const transactionData = normalizeTransactionPayload(request.body)

  if (!transactionData) {
    response.status(400).json({ message: 'Invalid transaction payload.' })
    return
  }

  const existingTransaction = transactions.find(
    (transaction) => transaction.id === transactionId,
  )

  if (!existingTransaction) {
    response.status(404).json({ message: 'Transaction not found.' })
    return
  }

  const updatedTransaction = {
    id: transactionId,
    ...transactionData,
  }

  transactions = transactions.map((transaction) =>
    transaction.id === transactionId ? updatedTransaction : transaction,
  )

  response.json(updatedTransaction)
})

app.delete('/transactions/:id', (request, response) => {
  const transactionId = Number(request.params.id)
  const existingTransaction = transactions.find(
    (transaction) => transaction.id === transactionId,
  )

  if (!existingTransaction) {
    response.status(404).json({ message: 'Transaction not found.' })
    return
  }

  transactions = transactions.filter(
    (transaction) => transaction.id !== transactionId,
  )

  response.status(204).send()
})

const server = app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use.`)
    return
  }

  console.error(error)
})
