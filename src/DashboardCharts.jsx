const GRID_COLOR = '#272d38'
const LABEL_COLOR = '#788292'

function getPoints(data, dataKey, width, height, margin, maxValue) {
  const plotWidth = width - margin.left - margin.right
  const plotHeight = height - margin.top - margin.bottom

  return data.map((item, index) => ({
    x: margin.left + (data.length === 1 ? plotWidth / 2 : (index / (data.length - 1)) * plotWidth),
    y: margin.top + (1 - item[dataKey] / maxValue) * plotHeight,
  }))
}

function pointsToPath(points) {
  return points.map(({ x, y }, index) => `${index === 0 ? 'M' : 'L'} ${x} ${y}`).join(' ')
}

function AxisGrid({ width, height, margin, maxValue, format = (value) => value }) {
  const plotHeight = height - margin.top - margin.bottom

  return [0, 1, 2, 3, 4].map((step) => {
    const value = (maxValue / 4) * step
    const y = margin.top + plotHeight - (step / 4) * plotHeight
    return (
      <g key={step}>
        <line x1={margin.left} y1={y} x2={width - margin.right} y2={y} stroke={GRID_COLOR} strokeDasharray="3 5" />
        <text x={margin.left - 10} y={y + 4} fill={LABEL_COLOR} fontSize="11" textAnchor="end">
          {format(value)}
        </text>
      </g>
    )
  })
}

export function TicketTrendChart({ data, hiddenLines }) {
  const width = 640
  const height = 280
  const margin = { top: 12, right: 12, bottom: 32, left: 48 }
  const maxValue = Math.max(...data.flatMap((item) => [item.created, item.solved]))
  const axisMax = Math.ceil(maxValue / 4) * 4
  const createdPoints = getPoints(data, 'created', width, height, margin, axisMax)
  const solvedPoints = getPoints(data, 'solved', width, height, margin, axisMax)

  return (
    <svg className="h-full w-full" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" role="img" aria-label="Created and resolved ticket volume">
      <AxisGrid width={width} height={height} margin={margin} maxValue={axisMax} />
      {data.map((item, index) => (
        <text key={item.day} x={createdPoints[index].x} y={height - 8} fill={LABEL_COLOR} fontSize="11" textAnchor="middle">
          {item.day}
        </text>
      ))}
      {!hiddenLines.includes('created') && (
        <path d={pointsToPath(createdPoints)} fill="none" stroke="#818cf8" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      )}
      {!hiddenLines.includes('solved') && (
        <path d={pointsToPath(solvedPoints)} fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      )}
    </svg>
  )
}

export function WeekdayBarChart({ data }) {
  const width = 440
  const height = 440
  const margin = { top: 12, right: 8, bottom: 32, left: 42 }
  const maxValue = Math.max(...data.flatMap((item) => [item.created, item.resolved]))
  const step = Math.ceil(maxValue / 4 / 10) * 10
  const axisMax = step * 4
  const plotWidth = width - margin.left - margin.right
  const plotHeight = height - margin.top - margin.bottom
  const groupWidth = plotWidth / data.length
  const barWidth = Math.min(20, groupWidth * 0.28)
  const barGap = 4

  return (
    <svg className="h-full w-full" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" role="img" aria-label="Created and resolved tickets by weekday">
      <AxisGrid width={width} height={height} margin={margin} maxValue={axisMax} />
      {data.map((item, index) => {
        const center = margin.left + groupWidth * (index + 0.5)
        const createdHeight = (item.created / axisMax) * plotHeight
        const resolvedHeight = (item.resolved / axisMax) * plotHeight
        return (
          <g key={item.day}>
            <rect
              x={center - barWidth - barGap / 2}
              y={margin.top + plotHeight - createdHeight}
              width={barWidth}
              height={createdHeight}
              rx="3"
              fill="#38bdf8"
            />
            <rect
              x={center + barGap / 2}
              y={margin.top + plotHeight - resolvedHeight}
              width={barWidth}
              height={resolvedHeight}
              rx="3"
              fill="#6366f1"
            />
            <text x={center} y={height - 8} fill={LABEL_COLOR} fontSize="11" textAnchor="middle">{item.day}</text>
          </g>
        )
      })}
    </svg>
  )
}

export function ReplyTimeChart({ data }) {
  const width = 640
  const height = 210
  const margin = { top: 10, right: 12, bottom: 30, left: 48 }
  const maxValue = Math.ceil(Math.max(...data.map((item) => item.hours)))
  const points = getPoints(data, 'hours', width, height, margin, maxValue)
  const baseY = height - margin.bottom
  const areaPath = `${pointsToPath(points)} L ${points[points.length - 1].x} ${baseY} L ${points[0].x} ${baseY} Z`

  return (
    <svg className="h-full w-full" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" role="img" aria-label="Average first response time">
      <defs>
        <linearGradient id="replyTimeFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <AxisGrid width={width} height={height} margin={margin} maxValue={maxValue} format={(value) => `${Number.isInteger(value) ? value : value.toFixed(1)}h`} />
      {data.map((item, index) => (
        <text key={item.day} x={points[index].x} y={height - 7} fill={LABEL_COLOR} fontSize="11" textAnchor="middle">{item.day}</text>
      ))}
      <path d={areaPath} fill="url(#replyTimeFill)" />
      <path d={pointsToPath(points)} fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}

export function DonutChart({ data, selected, onSelect, label }) {
  const radius = 62
  const circumference = 2 * Math.PI * radius
  const total = data.reduce((sum, item) => sum + item.value, 0)
  const segments = data.reduce((result, item) => {
    const previous = result[result.length - 1]
    return [
      ...result,
      {
        item,
        length: (item.value / total) * circumference,
        offset: previous ? previous.offset + previous.length : 0,
      },
    ]
  }, [])

  return (
    <svg className="h-full w-full" viewBox="0 0 176 176" role="img" aria-label={label}>
      <circle cx="88" cy="88" r={radius} fill="none" stroke="#242a34" strokeWidth="24" />
      {segments.map(({ item, length, offset }) => {
        return (
          <circle
            key={item.name}
            cx="88"
            cy="88"
            r={radius}
            fill="none"
            stroke={item.color}
            strokeWidth="24"
            strokeDasharray={`${length} ${circumference}`}
            strokeDashoffset={-offset}
            transform="rotate(-90 88 88)"
            className="cursor-pointer"
            onClick={() => onSelect(item)}
          />
        )
      })}
      <circle cx="88" cy="88" r="48" fill="#11151d" pointerEvents="none" />
      <text x="88" y="82" fill="#788292" fontSize="11" textAnchor="middle">{selected.name}</text>
      <text x="88" y="105" fill="#f1f5f9" fontSize="20" fontWeight="600" textAnchor="middle">{selected.value}%</text>
    </svg>
  )
}
