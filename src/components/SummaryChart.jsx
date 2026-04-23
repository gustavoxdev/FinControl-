import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { formatCurrency } from '../utils/Formatters'

function SummaryChart({ items }) {
  const chartData = items
    .filter((item) => item.title === 'Entradas' || item.title === 'Saídas')
    .map((item) => ({
      name: item.title,
      value: Math.abs(item.value),
      color: item.trend === 'positive' ? '#16a34a' : '#ef4444',
    }))

  return (
    <section className="panel">
      <div className="panel__header">
        <div>
          <p className="panel__eyebrow">Resumo financeiro</p>
          <h2>Entradas vs. saídas</h2>
        </div>
      </div>

      <div className="chart-card">
        <div className="chart-card__canvas">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={chartData} barSize={54}>
              <CartesianGrid vertical={false} strokeDasharray="4 4" stroke="#e2e8f0" />
              <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={12} />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={88}
                tickFormatter={(value) => formatCurrency(value)}
              />
              <Tooltip
                cursor={{ fill: 'rgba(241, 245, 249, 0.8)' }}
                formatter={(value) => formatCurrency(value)}
                contentStyle={{
                  border: '1px solid #e2e8f0',
                  borderRadius: '14px',
                  background: '#ffffff',
                }}
              />
              <Bar dataKey="value" radius={[14, 14, 0, 0]}>
                {chartData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card__legend">
          {chartData.map((item) => (
            <div className="chart-legend-item" key={item.name}>
              <span
                className="chart-legend-item__dot"
                style={{ backgroundColor: item.color }}
              ></span>
              <div>
                <p className="chart-legend-item__label">{item.name}</p>
                <strong className="chart-legend-item__value">
                  {formatCurrency(item.value)}
                </strong>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SummaryChart
