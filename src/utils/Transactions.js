const DEFAULT_FORM_DATA = {
  name: '',
  amount: '',
  type: 'income',
  date: '',
}

export function getDefaultTransactionForm() {
  return { ...DEFAULT_FORM_DATA }
}

export function buildSummaryCards(transactions) {
  const totals = transactions.reduce(
    (accumulator, transaction) => {
      accumulator.balance += transaction.amount

      if (transaction.type === 'income') {
        accumulator.income += transaction.amount
        accumulator.incomeCount += 1
      }

      if (transaction.type === 'expense') {
        accumulator.expense += transaction.amount
        accumulator.expenseCount += 1
      }

      return accumulator
    },
    {
      balance: 0,
      income: 0,
      incomeCount: 0,
      expense: 0,
      expenseCount: 0,
    },
  )

  return [
    {
      title: 'Saldo Total',
      value: totals.balance,
      change: 'Resumo atualizado',
      trend: totals.balance >= 0 ? 'positive' : 'negative',
    },
    {
      title: 'Entradas',
      value: totals.income,
      change: `${totals.incomeCount} registros`,
      trend: 'positive',
    },
    {
      title: 'Saídas',
      value: totals.expense,
      change: `${totals.expenseCount} registros`,
      trend: 'negative',
    },
  ]
}

export function buildTransactionPayload(formData, formatDate) {
  const parsedAmount = Number(formData.amount)

  if (!formData.name || !formData.date || Number.isNaN(parsedAmount) || parsedAmount <= 0) {
    return null
  }

  return {
    name: formData.name,
    amount: formData.type === 'expense' ? -parsedAmount : parsedAmount,
    type: formData.type,
    date: formatDate(formData.date),
  }
}
