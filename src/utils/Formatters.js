export function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}

export function formatDisplayDate(date) {
  return new Intl.DateTimeFormat('pt-BR').format(new Date(`${date}T00:00:00`))
}

export function formatInputDate(date) {
  const [day, month, year] = date.split('/')

  if (!day || !month || !year) {
    return ''
  }

  return `${year}-${month}-${day}`
}
