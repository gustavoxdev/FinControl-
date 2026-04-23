import { formatCurrency } from '../utils/Formatters'

function TransactionTable({ transactions, onEdit, onDelete }) {
  if (transactions.length === 0) {
    return (
      <section className="panel empty-state">
        <p className="panel__eyebrow">Atividade recente</p>
        <h2>Nenhuma transação</h2>
        <p className="empty-state__text">
          Adicione sua primeira transação para começar a acompanhar as movimentações.
        </p>
      </section>
    )
  }

  return (
    <section className="panel">
      <div className="panel__header">
        <div>
          <p className="panel__eyebrow">Atividade recente</p>
          <h2>Transações</h2>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="transactions-table">
          <thead>
            <tr>
              <th>Nome</th>
              <th>Valor</th>
              <th>Tipo</th>
              <th>Data</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction.id}>
                <td>{transaction.name}</td>
                <td>
                  <span
                    className={`transaction-value transaction-value--${transaction.type}`}
                  >
                    {formatCurrency(transaction.amount)}
                  </span>
                </td>
                <td>
                  <span className={`type-badge type-badge--${transaction.type}`}>
                    {transaction.type === 'income' ? 'Entrada' : 'Saída'}
                  </span>
                </td>
                <td>{transaction.date}</td>
                <td>
                  <div className="table-actions">
                    <button
                      className="table-action table-action--edit"
                      type="button"
                      onClick={() => onEdit(transaction)}
                    >
                      Editar
                    </button>
                    <button
                      className="table-action table-action--delete"
                      type="button"
                      onClick={() => onDelete(transaction.id)}
                    >
                      Deletar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default TransactionTable
