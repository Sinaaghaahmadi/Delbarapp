import {
  ArrowRight,
  Bell,
  Home,
  Receipt,
  CalendarDays,
  MessagesSquare,
  User,
  Sparkles,
  X,
  Send,
  Zap,
  Droplets,
  Flame,
  Building2,
  ArrowUpDown,
  Leaf,
  TrendingDown,
  CheckCircle2,
  Wallet,
  Clock,
  AlertTriangle,
  ChevronLeft,
} from 'lucide-react'
import { Logo, Skyline, SignalIcon, WifiIcon, BatteryIcon } from './icons'
import { faDigits } from './utils'

const SERVICE_ICONS = {
  zap: Zap,
  droplets: Droplets,
  flame: Flame,
  building: Building2,
  sparkles: Sparkles,
  'arrow-up-down': ArrowUpDown,
  leaf: Leaf,
}

const SERVICE_SHADOWS = {
  electricity: 'rgba(45,156,219,.4)',
  water: 'rgba(47,128,237,.4)',
  gas: 'rgba(242,153,74,.4)',
  council: 'rgba(155,81,224,.4)',
  janitor: 'rgba(235,87,87,.4)',
  elevator: 'rgba(39,174,96,.4)',
  green: 'rgba(33,150,83,.4)',
}

export function StatusBar() {
  return (
    <div className="status-bar">
      <span>۹:۴۱</span>
      <div className="status-icons">
        <SignalIcon />
        <WifiIcon />
        <BatteryIcon />
      </div>
    </div>
  )
}

export function AppBar({ title, showBack, onBack, role, onToggleRole, onBell, hideBrand }) {
  const roleLabel = role === 'manager' ? 'مدیر' : role === 'owner' ? 'مالک' : 'ساکن'
  return (
    <header className="appbar">
      <div className="appbar-start">
        {showBack && (
          <button className="icon-btn" onClick={onBack} aria-label="بازگشت">
            <ArrowRight size={20} />
          </button>
        )}
        {!hideBrand && <Logo size={28} className="appbar-logo" />}
        <div className={hideBrand ? 'appbar-page' : 'appbar-title'}>{title || 'پادشارژ'}</div>
      </div>
      <div className="appbar-actions">
        <button className="role-chip" onClick={onToggleRole}>
          {roleLabel}
        </button>
        <button className="icon-btn" onClick={onBell} aria-label="اعلان‌ها">
          <Bell size={18} />
          <i className="dot-red" />
        </button>
      </div>
    </header>
  )
}

const TABS = [
  { id: 'home', label: 'خانه', Icon: Home },
  { id: 'bills', label: 'قبوض', Icon: Receipt },
  { id: 'reserve', label: 'رزرو', Icon: CalendarDays },
  { id: 'group', label: 'گروه', Icon: MessagesSquare },
  { id: 'profile', label: 'من', Icon: User },
]

export function BottomNav({ tab, onChange, unread }) {
  return (
    <nav className="bottom-nav">
      {TABS.map(({ id, label, Icon }) => {
        const active = tab === id
        return (
          <button key={id} className={`nav-item ${active ? 'active' : ''}`} onClick={() => onChange(id)}>
            {active && <i className="indi" />}
            <Icon size={22} strokeWidth={active ? 2.4 : 1.7} fill={active ? 'currentColor' : 'none'} />
            <span>{label}</span>
            {id === 'group' && unread > 0 && <i className="ndot" />}
          </button>
        )
      })}
    </nav>
  )
}

export function AIFAB({ onClick }) {
  return (
    <div className="fab-wrap">
      <i className="fab-pulse" />
      <button className="fab" onClick={onClick} aria-label="دستیار هوشمند">
        <Sparkles size={22} />
      </button>
    </div>
  )
}

export function AISuggestionBar({ text, onClick }) {
  return (
    <button className="ai-bar" onClick={onClick}>
      <Sparkles size={16} color="#2D9CDB" />
      <p>{text}</p>
      <ChevronLeft size={14} color="#8B8FA3" />
    </button>
  )
}

export function AIPanel({ open, onClose, ctx, messages, onSend, onChip }) {
  if (!open) return null
  return (
    <>
      <div className="backdrop" onClick={onClose} />
      <aside className="sheet">
        <div className="sheet-head">
          <div className="sheet-ava">
            <Sparkles size={20} />
          </div>
          <div>
            <h3>دستیار هوشمند پادشارژ</h3>
            <p>AI Assistant</p>
          </div>
          <button className="sheet-x" onClick={onClose} aria-label="بستن">
            <X size={20} />
          </button>
        </div>
        <div className="chips-scroll">
          {ctx.chips.map((c) => (
            <button key={c.id} className="sug-chip" onClick={() => onChip(c)}>
              <b>{c.label}</b>
              <span>{c.desc}</span>
            </button>
          ))}
        </div>
        <div className="chat-log">
          {messages.map((m, i) => (
            <div key={i} className={`bubble ${m.role === 'user' ? 'me' : 'ai'}`}>
              {m.text}
            </div>
          ))}
        </div>
        <form
          className="composer"
          onSubmit={(e) => {
            e.preventDefault()
            const v = e.target.msg.value.trim()
            if (v) {
              onSend(v)
              e.target.reset()
            }
          }}
        >
          <input name="msg" placeholder="پیام خود را بنویسید…" />
          <button className="send" type="submit" aria-label="ارسال">
            <Send size={16} />
          </button>
        </form>
      </aside>
    </>
  )
}

export function ServiceIcon({ id, icon, gradient, size = 44 }) {
  const Icon = SERVICE_ICONS[icon] || Zap
  return (
    <div
      className="svc"
      style={{
        width: size,
        height: size,
        background: gradient,
        '--svc-shadow': SERVICE_SHADOWS[id] || 'rgba(45,156,219,.35)',
      }}
    >
      <Icon size={size * 0.42} color="#fff" strokeWidth={2.2} />
    </div>
  )
}

export function StatCard({ label, value, icon, tone = 'info', badge }) {
  const tones = {
    info: { bg: 'var(--brand-primary-light)', fg: 'var(--brand-primary)' },
    ok: { bg: 'var(--brand-success-bg)', fg: 'var(--brand-success)' },
    warn: { bg: 'var(--brand-warning-bg)', fg: 'var(--brand-warning)' },
    err: { bg: 'var(--brand-error-bg)', fg: 'var(--brand-error)' },
  }
  const t = tones[tone]
  const Ico = icon
  return (
    <div className="stat">
      <div className="stat-top">
        <span className="stat-label">{label}</span>
        <div className="icon-bubble" style={{ background: t.bg, color: t.fg }}>
          <Ico size={14} />
        </div>
      </div>
      <div className="stat-val">{value}</div>
      {badge}
    </div>
  )
}

export function StatusBadge({ status }) {
  const map = {
    paid: { cls: 'ok', t: 'تسویه' },
    pending: { cls: 'warn', t: 'در انتظار' },
    overdue: { cls: 'err', t: 'معوق' },
    approved: { cls: 'ok', t: 'تأیید شده' },
    rejected: { cls: 'err', t: 'رد شده' },
    منتظر: { cls: 'warn', t: 'منتظر' },
    تسویه: { cls: 'ok', t: 'تسویه' },
    معوق: { cls: 'err', t: 'معوق' },
  }
  const m = map[status] || { cls: 'gray', t: status }
  return <span className={`badge ${m.cls}`}>{m.t}</span>
}

export function Phone({ children, theme }) {
  return (
    <div className="phone" data-theme={theme}>
      <div className="phone-screen">
        <div className="punch" />
        {children}
        <div className="gesture" />
      </div>
    </div>
  )
}

export {
  TrendingDown,
  CheckCircle2,
  Wallet,
  Clock,
  AlertTriangle,
  Zap,
  Home,
  Building2,
}

export function formatStatusFa(s) {
  return { paid: 'تسویه', pending: 'منتظر', overdue: 'معوق' }[s] || s
}

export function faMoney(n) {
  return faDigits(Number(n).toLocaleString('en-US'))
}
