import { useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Clock3,
  Download,
  LayoutDashboard,
  LifeBuoy,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  Radio,
  Search,
  Ticket,
  Tickets,
  TrendingUp,
  X,
} from 'lucide-react'
import {
  DonutChart,
  ReplyTimeChart,
  TicketTrendChart,
  WeekdayBarChart,
} from './DashboardCharts.jsx'

const ticketTrends = {
  '7d': [
    { day: 'Mon', created: 28, solved: 34 },
    { day: 'Tue', created: 42, solved: 51 },
    { day: 'Wed', created: 35, solved: 39 },
    { day: 'Thu', created: 47, solved: 42 },
    { day: 'Fri', created: 58, solved: 68 },
    { day: 'Sat', created: 46, solved: 57 },
    { day: 'Sun', created: 61, solved: 49 },
  ],
  '30d': [
    { day: 'Week 1', created: 192, solved: 178 },
    { day: 'Week 2', created: 218, solved: 204 },
    { day: 'Week 3', created: 205, solved: 220 },
    { day: 'Week 4', created: 246, solved: 231 },
  ],
  '90d': [
    { day: 'Jan', created: 720, solved: 688 },
    { day: 'Feb', created: 812, solved: 779 },
    { day: 'Mar', created: 895, solved: 864 },
  ],
}

const replyTrends = {
  '7d': [
    { day: 'Mon', hours: 2.8 },
    { day: 'Tue', hours: 2.1 },
    { day: 'Wed', hours: 2.5 },
    { day: 'Thu', hours: 1.7 },
    { day: 'Fri', hours: 2.2 },
    { day: 'Sat', hours: 1.4 },
    { day: 'Sun', hours: 1.8 },
  ],
  '30d': [
    { day: 'Week 1', hours: 2.8 },
    { day: 'Week 2', hours: 2.4 },
    { day: 'Week 3', hours: 2.1 },
    { day: 'Week 4', hours: 1.9 },
  ],
  '90d': [
    { day: 'Jan', hours: 3.2 },
    { day: 'Feb', hours: 2.6 },
    { day: 'Mar', hours: 2.1 },
  ],
}

const metricSets = {
  '7d': {
    tickets: '1,284',
    response: '2.4h',
    resolution: '22h 40m',
    channelActivity: '846',
    ticketTrend: '+12.8%',
    responseTrend: '−20.0%',
    resolutionTrend: '−5.3%',
    channelTrend: '+8.4%',
    channelDetail: 'Messages 20% · Email +33%',
  },
  '30d': {
    tickets: '4,892',
    response: '2.1h',
    resolution: '21h 55m',
    channelActivity: '3,216',
    ticketTrend: '+10.2%',
    responseTrend: '−14.7%',
    resolutionTrend: '−4.1%',
    channelTrend: '+11.2%',
    channelDetail: 'Messages 22% · Email +29%',
  },
  '90d': {
    tickets: '13,482',
    response: '1.9h',
    resolution: '20h 42m',
    channelActivity: '8,914',
    ticketTrend: '+8.6%',
    responseTrend: '−18.2%',
    resolutionTrend: '−7.8%',
    channelTrend: '+9.7%',
    channelDetail: 'Messages 25% · Email +24%',
  },
}

const ticketTypes = [
  { name: 'Sales', value: 25, color: '#38bdf8' },
  { name: 'Setup', value: 20, color: '#6366f1' },
  { name: 'Bug', value: 35, color: '#0ea5e9' },
  { name: 'Features', value: 20, color: '#818cf8' },
]

const ticketFlow = [
  { name: 'New Tickets', value: 38, color: '#38bdf8' },
  { name: 'Returned Tickets', value: 62, color: '#6366f1' },
]

const weekdayTickets = [
  { day: 'Mon', created: 82, resolved: 54 },
  { day: 'Tue', created: 64, resolved: 35 },
  { day: 'Wed', created: 112, resolved: 72 },
  { day: 'Thu', created: 48, resolved: 28 },
  { day: 'Fri', created: 132, resolved: 84 },
  { day: 'Sat', created: 70, resolved: 46 },
  { day: 'Sun', created: 91, resolved: 65 },
]

const recentTickets = [
  { id: 'TK-2048', subject: 'Unable to update billing details', customer: 'Olivia Martin', initials: 'OM', color: 'bg-violet-500/15 text-violet-300', status: 'Open', priority: 'High', updated: '2 min ago' },
  { id: 'TK-2047', subject: 'Question about team invitations', customer: 'Noah Williams', initials: 'NW', color: 'bg-sky-500/15 text-sky-300', status: 'In progress', priority: 'Normal', updated: '18 min ago' },
  { id: 'TK-2046', subject: 'Export report is missing columns', customer: 'Ava Johnson', initials: 'AJ', color: 'bg-emerald-500/15 text-emerald-300', status: 'Resolved', priority: 'Normal', updated: '42 min ago' },
  { id: 'TK-2045', subject: 'Cannot connect workspace domain', customer: 'Liam Brown', initials: 'LB', color: 'bg-amber-500/15 text-amber-300', status: 'Open', priority: 'Urgent', updated: '1 hour ago' },
]

const navItems = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Tickets', icon: Ticket, badge: '12' },
]

function downloadTicketReport(range) {
  const rows = ticketTrends[range]
  const report = [
    'Period,Tickets Created,Tickets Solved',
    ...rows.map(({ day, created, solved }) => `${day},${created},${solved}`),
  ].join('\n')
  const url = URL.createObjectURL(new Blob([report], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = `crm-ticket-report-${range}.csv`
  link.click()
  URL.revokeObjectURL(url)
}

function Card({ children, className = '' }) {
  return (
    <section className={`rounded-xl border border-[#272d38] bg-[#11151d] shadow-sm ${className}`}>
      {children}
    </section>
  )
}

function SectionHeading({ title, description, action }) {
  return (
    <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
      <div>
        <h2 className="text-sm font-semibold text-slate-100">{title}</h2>
        {description && <p className="mt-1 text-xs text-slate-500">{description}</p>}
      </div>
      {action}
    </div>
  )
}

function Sidebar({ activeSection, onSelect, onDownload, mobileOpen, onClose }) {
  const [expanded, setExpanded] = useState({ Channels: true, 'Ticket status': true })

  const selectSection = (section) => {
    onSelect(section)
    onClose()
  }

  const navButton = (label, Icon, badge) => (
    <button
      key={label}
      type="button"
      onClick={() => selectSection(label)}
      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
        activeSection === label
          ? 'bg-[#1c2431] text-slate-100'
          : 'text-slate-400 hover:bg-[#171c25] hover:text-slate-100'
      }`}
    >
      <Icon size={17} strokeWidth={1.8} />
      <span className="flex-1 text-left">{label}</span>
      {badge && <span className="rounded-md bg-[#252c38] px-1.5 py-0.5 text-[10px] text-slate-400">{badge}</span>}
    </button>
  )

  const expandableGroup = (label, Icon, children) => (
    <div key={label}>
      <button
        type="button"
        aria-expanded={expanded[label]}
        onClick={() => setExpanded((current) => ({ ...current, [label]: !current[label] }))}
        className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-400 hover:bg-[#171c25] hover:text-slate-100"
      >
        <Icon size={17} strokeWidth={1.8} />
        <span className="flex-1 text-left">{label}</span>
        {expanded[label] ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
      </button>
      {expanded[label] && (
        <div className="ml-5 mt-1 space-y-1 border-l border-[#2a303b] pl-3">
          {children.map(([child, ChildIcon]) => (
            <button
              key={child}
              type="button"
              onClick={() => selectSection(child)}
              className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-xs ${
                activeSection === child ? 'text-slate-100' : 'text-slate-500 hover:text-slate-200'
              }`}
            >
              <ChildIcon size={14} strokeWidth={1.8} />
              {child}
            </button>
          ))}
        </div>
      )}
    </div>
  )

  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
        />
      )}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-[#252a34] bg-[#0e1117] px-4 py-5 transition-transform lg:translate-x-0 ${
        mobileOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="mb-8 flex items-center justify-between px-2">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-[#11151d]">
              <BarChart3 size={19} strokeWidth={2.2} />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-tight text-slate-100">Northstar</p>
              <p className="mt-0.5 text-[11px] text-slate-500">Customer operations</p>
            </div>
          </div>
          <button type="button" onClick={onClose} aria-label="Close menu" className="rounded-md p-1.5 text-slate-500 hover:bg-[#1b2029] lg:hidden">
            <X size={18} />
          </button>
        </div>

        <div className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-600">Workspace</div>
        <nav className="space-y-1">
          {navItems.map(({ label, icon: Icon, badge }) => navButton(label, Icon, badge))}
        </nav>

        <div className="mb-2 mt-8 px-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-600">Manage</div>
        <nav className="space-y-1">
          {expandableGroup('Channels', Radio, [
            ['Email', Mail],
            ['Phone calls', Phone],
            ['Live chat', MessageCircle],
          ])}
          {expandableGroup('Ticket status', Tickets, [
            ['Created', Ticket],
            ['Solved', Check],
            ['Skipped', CircleHelp],
            ['In progress', Clock3],
          ])}
        </nav>

        <div className="mt-auto space-y-3">
          <div className="flex items-center justify-between border-t border-[#252a34] pt-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#283140] text-xs font-medium text-slate-200">AM</div>
              <div>
                <p className="text-xs font-medium text-slate-200">Alex Morgan</p>
                <p className="text-[11px] text-slate-500">Admin</p>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onDownload}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#303744] bg-[#171c25] px-3 py-2.5 text-xs font-medium text-slate-300 hover:bg-[#202632] hover:text-white"
          >
            <Download size={15} />
            Export ticket report
          </button>
        </div>
      </aside>
    </>
  )
}

function KpiCard({ title, value, detail, trend, direction, icon: Icon }) {
  const TrendIcon = direction === 'down' ? ArrowDownRight : ArrowUpRight
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-400">{title}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-100">{value}</p>
        </div>
        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#303744] bg-[#171c25] text-slate-400">
          <Icon size={17} strokeWidth={1.8} />
        </span>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
        <span className="inline-flex items-center gap-0.5 font-medium text-emerald-400">
          <TrendIcon size={14} />
          {trend}
        </span>
        <span className="text-slate-500">{detail}</span>
      </div>
    </Card>
  )
}

function ChartLegend({ hiddenLines, onToggle }) {
  const entries = [
    { key: 'created', label: 'Created', color: '#818cf8' },
    { key: 'solved', label: 'Resolved', color: '#38bdf8' },
  ]
  return (
    <div className="flex items-center gap-4">
      {entries.map((entry) => (
        <button
          key={entry.key}
          type="button"
          aria-pressed={!hiddenLines.includes(entry.key)}
          onClick={() => onToggle(entry.key)}
          className={`flex items-center gap-2 text-xs ${hiddenLines.includes(entry.key) ? 'text-slate-600' : 'text-slate-400 hover:text-slate-200'}`}
        >
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: hiddenLines.includes(entry.key) ? '#475569' : entry.color }} />
          {entry.label}
        </button>
      ))}
    </div>
  )
}

function TicketTrendCard({ data }) {
  const [hiddenLines, setHiddenLines] = useState([])
  const toggleLine = (key) => {
    setHiddenLines((current) => current.includes(key)
      ? current.filter((line) => line !== key)
      : [...current, key])
  }

  return (
    <Card className="p-5 lg:col-span-2">
      <SectionHeading
        title="Ticket volume"
        description="Created and resolved tickets over time"
        action={<ChartLegend hiddenLines={hiddenLines} onToggle={toggleLine} />}
      />
      <div className="h-[280px] w-full">
        <TicketTrendChart data={data} hiddenLines={hiddenLines} />
      </div>
    </Card>
  )
}

function WeekdayChartCard() {
  return (
    <Card className="p-5 lg:row-span-2">
      <SectionHeading title="Tickets by weekday" description="Created vs. resolved" />
      <div className="h-[440px] w-full max-lg:h-[320px]">
        <WeekdayBarChart data={weekdayTickets} />
      </div>
      <div className="mt-3 flex items-center gap-4 text-xs text-slate-500">
        <span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-sky-400" />Created</span>
        <span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-indigo-500" />Resolved</span>
      </div>
    </Card>
  )
}

function ReplyTimeCard({ data }) {
  return (
    <Card className="p-5 lg:col-span-2">
      <SectionHeading title="First response time" description="Average time to first reply" />
      <div className="h-[210px] w-full">
        <ReplyTimeChart data={data} />
      </div>
    </Card>
  )
}

function TicketTypeCard() {
  const [selectedType, setSelectedType] = useState(ticketTypes[0])
  return (
    <Card className="p-5">
      <SectionHeading title="Tickets by type" description="Share of incoming requests" />
      <div className="flex flex-col items-center gap-5 sm:flex-row sm:justify-between">
        <div className="h-44 w-44 shrink-0">
          <DonutChart data={ticketTypes} selected={selectedType} onSelect={setSelectedType} label="Tickets by type" />
        </div>
        <div className="grid w-full grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-1">
          {ticketTypes.map((item) => (
            <button key={item.name} type="button" onClick={() => setSelectedType(item)} className="flex items-center gap-2 text-left text-xs text-slate-400 hover:text-slate-100">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="flex-1">{item.name}</span>
              <span className="tabular-nums text-slate-300">{item.value}%</span>
            </button>
          ))}
        </div>
      </div>
    </Card>
  )
}

function TicketFlowCard() {
  const [selectedFlow, setSelectedFlow] = useState(ticketFlow[0])
  return (
    <Card className="p-5">
      <SectionHeading title="New vs. returned" description="Ticket resolution mix" />
      <div className="flex flex-col items-center gap-5 sm:flex-row sm:justify-between">
        <div className="h-44 w-44 shrink-0">
          <DonutChart data={ticketFlow} selected={selectedFlow} onSelect={setSelectedFlow} label="New and returned tickets" />
        </div>
        <div className="grid w-full grid-cols-1 gap-3">
          {ticketFlow.map((item) => (
            <button key={item.name} type="button" onClick={() => setSelectedFlow(item)} className="flex items-center gap-2 text-left text-xs text-slate-400 hover:text-slate-100">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="flex-1">{item.name}</span>
              <span className="tabular-nums text-slate-300">{item.value}%</span>
            </button>
          ))}
        </div>
      </div>
    </Card>
  )
}

function RecentTicketsCard({ searchQuery, onClearSearch }) {
  const query = searchQuery.trim().toLowerCase()
  const filteredTickets = recentTickets.filter((ticket) => (
    [ticket.id, ticket.subject, ticket.customer, ticket.status, ticket.priority]
      .some((value) => value.toLowerCase().includes(query))
  ))

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#272d38] px-5 py-4">
        <div>
          <h2 className="text-sm font-semibold text-slate-100">Recent tickets</h2>
          <p className="mt-1 text-xs text-slate-500">Latest customer conversations</p>
        </div>
        {searchQuery && (
          <button type="button" onClick={onClearSearch} className="rounded-lg border border-[#303744] px-3 py-2 text-xs font-medium text-slate-300 hover:bg-[#1b2029]">
            Clear search
          </button>
        )}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] text-left text-xs">
          <thead className="bg-[#0f131a] text-[10px] font-medium uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-5 py-3">Ticket</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Priority</th>
              <th className="px-5 py-3 text-right">Updated</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#242a34]">
            {filteredTickets.map((ticket) => (
              <tr key={ticket.id} className="hover:bg-[#171c25]">
                <td className="px-5 py-3.5">
                  <p className="font-medium text-slate-200">{ticket.subject}</p>
                  <p className="mt-1 text-[11px] text-slate-500">{ticket.id}</p>
                </td>
                <td className="px-4 py-3.5">
                  <span className="flex items-center gap-2.5 text-slate-300">
                    <span className={`flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-medium ${ticket.color}`}>{ticket.initials}</span>
                    {ticket.customer}
                  </span>
                </td>
                <td className="px-4 py-3.5">
                  <span className={`rounded-full px-2.5 py-1 text-[10px] ${
                    ticket.status === 'Resolved'
                      ? 'bg-emerald-400/10 text-emerald-300'
                      : ticket.status === 'Open'
                        ? 'bg-sky-400/10 text-sky-300'
                        : 'bg-amber-400/10 text-amber-300'
                  }`}>{ticket.status}</span>
                </td>
                <td className={`px-4 py-3.5 ${ticket.priority === 'Urgent' ? 'text-rose-300' : ticket.priority === 'High' ? 'text-amber-300' : 'text-slate-400'}`}>
                  {ticket.priority}
                </td>
                <td className="px-5 py-3.5 text-right text-slate-500">{ticket.updated}</td>
              </tr>
            ))}
            {filteredTickets.length === 0 && (
              <tr>
                <td colSpan="5" className="px-5 py-10 text-center text-sm text-slate-500">
                  No tickets match “{searchQuery}”.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  )
}

function Dashboard() {
  const [activeSection, setActiveSection] = useState('Overview')
  const [dateRange, setDateRange] = useState('7d')
  const [searchQuery, setSearchQuery] = useState('')
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  const activeTitle = activeSection
  const metrics = metricSets[dateRange]

  return (
    <div className="min-h-screen bg-[#0b0d12] text-slate-100">
      <Sidebar
        activeSection={activeSection}
        onSelect={setActiveSection}
        onDownload={() => downloadTicketReport(dateRange)}
        mobileOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
      />

      <main className="min-w-0 lg:pl-64">
        <div className="mx-auto max-w-[1600px] px-4 py-5 sm:px-6 lg:px-8 lg:py-7">
          <header className="mb-7 flex flex-col justify-between gap-5 border-b border-[#252a34] pb-6 xl:flex-row xl:items-center">
            <div className="flex items-start gap-3">
              <button
                type="button"
                aria-label="Open navigation"
                onClick={() => setMobileNavOpen(true)}
                className="mt-0.5 rounded-lg border border-[#2b313d] p-2 text-slate-400 hover:bg-[#171c25] lg:hidden"
              >
                <Menu size={18} />
              </button>
              <div>
                <p className="mb-1 text-xs font-medium text-slate-500">Workspace / {activeTitle}</p>
                <h1 className="text-2xl font-semibold tracking-tight text-slate-100">{activeTitle}</h1>
                <p className="mt-1.5 text-sm text-slate-500">A clear view of your customer support performance.</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <label className="relative flex h-10 min-w-[220px] flex-1 items-center sm:flex-none">
                <Search size={16} className="pointer-events-none absolute left-3 text-slate-500" />
                <input
                  type="search"
                  aria-label="Search tickets"
                  placeholder="Search tickets..."
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  className="h-full w-full rounded-lg border border-[#2b313d] bg-[#11151d] pl-9 pr-3 text-sm text-slate-200 outline-none placeholder:text-slate-600 focus:border-slate-500"
                />
              </label>
              <label className="relative flex h-10 min-w-[145px] items-center">
                <CalendarDays size={15} className="pointer-events-none absolute left-3 text-slate-500" />
                <select
                  aria-label="Date range"
                  value={dateRange}
                  onChange={(event) => setDateRange(event.target.value)}
                  className="h-full w-full appearance-none rounded-lg border border-[#2b313d] bg-[#11151d] pl-9 pr-9 text-sm text-slate-300 outline-none focus:border-slate-500"
                >
                  <option value="7d">Last 7 days</option>
                  <option value="30d">Last 30 days</option>
                  <option value="90d">Last 90 days</option>
                </select>
                <ChevronDown size={14} className="pointer-events-none absolute right-3 text-slate-500" />
              </label>
              <button
                type="button"
                onClick={() => downloadTicketReport(dateRange)}
                className="flex h-10 items-center gap-2 rounded-lg border border-[#2b313d] bg-[#11151d] px-3 text-sm font-medium text-slate-300 hover:bg-[#191e27] hover:text-white"
              >
                <Download size={15} />
                <span className="hidden sm:inline">Export</span>
              </button>
              <div className="hidden h-10 items-center gap-2.5 border-l border-[#2b313d] pl-4 md:flex">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#283140] text-[11px] font-medium text-slate-200">AM</div>
                <div className="hidden xl:block">
                  <p className="text-xs font-medium text-slate-200">Alex Morgan</p>
                  <p className="text-[10px] text-slate-500">Administrator</p>
                </div>
              </div>
            </div>
          </header>

          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-slate-300">Support overview</h2>
            <p className="text-[11px] text-slate-500">Example data · {dateRange === '7d' ? 'Last 7 days' : dateRange === '30d' ? 'Last 30 days' : 'Last 90 days'}</p>
          </div>

          <section aria-label="Support metrics" className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <KpiCard title="Total tickets" value={metrics.tickets} detail="vs. previous period" trend={metrics.ticketTrend} direction="up" icon={Tickets} />
            <KpiCard title="Avg. first reply" value={metrics.response} detail="average response time" trend={metrics.responseTrend} direction="down" icon={Clock3} />
            <KpiCard title="Avg. full resolution" value={metrics.resolution} detail="average resolution time" trend={metrics.resolutionTrend} direction="down" icon={TrendingUp} />
            <KpiCard title="Channel activity" value={metrics.channelActivity} detail={metrics.channelDetail} trend={metrics.channelTrend} direction="up" icon={MessageCircle} />
          </section>

          <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-3">
            <TicketTrendCard data={ticketTrends[dateRange]} />
            <WeekdayChartCard />
            <TicketTypeCard />
            <TicketFlowCard />
            <ReplyTimeCard data={replyTrends[dateRange]} />
          </div>

          <RecentTicketsCard searchQuery={searchQuery} onClearSearch={() => setSearchQuery('')} />
          <footer className="flex flex-wrap items-center justify-between gap-2 py-5 text-[11px] text-slate-600">
            <span>Northstar CRM · Dashboard preview</span>
            <span className="flex items-center gap-1.5"><LifeBuoy size={13} /> Need help? Contact support</span>
          </footer>
        </div>
      </main>
    </div>
  )
}

export default Dashboard
