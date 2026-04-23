function DashboardHeader({ onCreateTransaction }) {
  return (
    <div className="dashboard__toolbar">
      <div>
        <p className="dashboard__eyebrow">Visão geral</p>
        <h2 className="dashboard__heading">Controle suas finanças</h2>
      </div>

      <button className="primary-button" type="button" onClick={onCreateTransaction}>
        Nova Transação
      </button>
    </div>
  )
}

export default DashboardHeader
