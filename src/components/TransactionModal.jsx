function TransactionModal({
  formData,
  isEditing,
  isSaving,
  onChange,
  onClose,
  onSubmit,
}) {
  return (
    <div className="modal-overlay" role="presentation" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="transaction-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal__header">
          <div>
            <p className="dashboard__eyebrow">Cadastro</p>
            <h2 className="modal__title" id="transaction-modal-title">
              {isEditing ? 'Editar Transação' : 'Nova Transação'}
            </h2>
          </div>

          <button className="secondary-button" type="button" onClick={onClose}>
            Fechar
          </button>
        </div>

        <form className="modal__form" onSubmit={onSubmit}>
          <label className="field">
            <span className="field__label">Nome</span>
            <input
              className="field__input"
              name="name"
              type="text"
              placeholder="Ex.: Salário"
              value={formData.name}
              onChange={onChange}
              disabled={isSaving}
            />
          </label>

          <label className="field">
            <span className="field__label">Valor</span>
            <input
              className="field__input"
              name="amount"
              type="number"
              min="0"
              step="0.01"
              placeholder="0,00"
              value={formData.amount}
              onChange={onChange}
              disabled={isSaving}
            />
          </label>

          <label className="field">
            <span className="field__label">Tipo</span>
            <select
              className="field__input"
              name="type"
              value={formData.type}
              onChange={onChange}
              disabled={isSaving}
            >
              <option value="income">Entrada</option>
              <option value="expense">Saída</option>
            </select>
          </label>

          <label className="field">
            <span className="field__label">Data</span>
            <input
              className="field__input"
              name="date"
              type="date"
              value={formData.date}
              onChange={onChange}
              disabled={isSaving}
            />
          </label>

          <div className="modal__actions">
            <button
              className="secondary-button"
              type="button"
              onClick={onClose}
              disabled={isSaving}
            >
              Fechar
            </button>
            <button className="primary-button" type="submit" disabled={isSaving}>
              {isSaving ? 'Salvando...' : 'Salvar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default TransactionModal
