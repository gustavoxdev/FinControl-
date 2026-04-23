async function parseResponse(response) {
  const data = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(data?.message || 'Nao foi possivel concluir a operacao.')
  }

  return data
}

export async function fetchTransactions() {
  const response = await fetch('/transactions')
  return parseResponse(response)
}

export async function createTransaction(payload) {
  const response = await fetch('/transactions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  return parseResponse(response)
}

export async function updateTransaction(transactionId, payload) {
  const response = await fetch(`/transactions/${transactionId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  return parseResponse(response)
}

export async function deleteTransaction(transactionId) {
  const response = await fetch(`/transactions/${transactionId}`, {
    method: 'DELETE',
  })

  if (!response.ok) {
    await parseResponse(response)
  }
}
