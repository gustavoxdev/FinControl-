import { formatCurrency } from '../utils/Formatters'

function Cards({ items }) {
  return (
    <section className="cards-grid">
      {items.map((item) => (
        <article className={`summary-card summary-card--${item.trend}`} key={item.title}>
          <p className="summary-card__title">{item.title}</p>
          <strong className={`summary-card__value summary-card__value--${item.trend}`}>
            {formatCurrency(item.value)}
          </strong>
          <span className={`summary-card__trend summary-card__trend--${item.trend}`}>
            {item.change}
          </span>
        </article>
      ))}
    </section>
  )
}

export default Cards
