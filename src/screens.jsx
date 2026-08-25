import { useMemo, useState } from 'react'
import {
  Download,
  Upload,
  FileSpreadsheet,
  MessageCircle,
  Settings,
  BookOpen,
  Info,
  LogOut,
  Building2,
  Plus,
  Trash2,
  Paperclip,
  Check,
  TrendingDown,
  CheckCircle2,
  Wallet,
  Zap,
  Clock,
  AlertTriangle,
  Home,
} from 'lucide-react'
import {
  AppBar,
  AISuggestionBar,
  ServiceIcon,
  StatCard,
  StatusBadge,
  faMoney,
} from './components'
import { Logo, Skyline } from './icons'
import { GroupedBarChart, AreaChart, LineChart } from './charts'
import {
  USER,
  BUILDING,
  SERVICES,
  CURRENT_BILL,
  BILL_HISTORY,
  CONSUMPTION,
  AREAS,
  TIME_SLOTS,
  MY_RESERVATIONS,
  POLLS,
  THREADS,
  CHAT_MESSAGES,
  UNITS,
  COLLECTION_TREND,
  UTILITY_COST,
  OWNER_PROPERTIES,
  PENDING_RESERVATIONS,
  APPROVED_RESERVATIONS,
  REJECTED_RESERVATIONS,
} from './data'
import { faDigits, formatToman, formatNum, WEEKDAYS } from './utils'

function Shell({ children, title, showBack, hideBrand, nav, onBack, role, onToggleRole, onBell }) {
  return (
    <div className="app-shell">
      <AppBar
        title={title}
        showBack={showBack}
        hideBrand={hideBrand}
        onBack={onBack}
        role={role}
        onToggleRole={onToggleRole}
        onBell={onBell}
      />
      {children}
    </div>
  )
}

export function Splash({ onStart }) {
  return (
    <div className="splash">
      <Skyline variant="light" className="skyline" />
      <div className="splash-center">
        <Logo size={88} />
        <h1>پادشارژ</h1>
        <p>مدیریت هوشمند شارژ ساختمان</p>
      </div>
      <div className="dots">
        <i className="on" />
        <i />
        <i />
      </div>
      <button className="btn primary block" onClick={onStart} style={{ animation: 'fadeUp .4s .6s ease both' }}>
        شروع کنید
      </button>
    </div>
  )
}

export function RoleSelect({ onPick }) {
  const roles = [
    { id: 'resident', emoji: '👤', title: 'ساکن', sub: 'مشاهده و پرداخت شارژ' },
    { id: 'manager', emoji: '🏢', title: 'مدیر ساختمان', sub: 'مدیریت کامل ساختمان' },
    { id: 'owner', emoji: '🏠', title: 'مالک', sub: 'نمای کلی مالی' },
  ]
  const [sel, setSel] = useState('resident')
  return (
    <div className="app-shell">
      <div className="scroll">
        <h2 className="h-greet" style={{ margin: '12px 0 18px' }}>
          نقش شما چیست؟
        </h2>
        <div className="stack">
          {roles.map((r) => (
            <button key={r.id} className={`role-card ${sel === r.id ? 'sel' : ''}`} onClick={() => setSel(r.id)}>
              <div className="role-ico">{r.emoji}</div>
              <div>
                <h3>{r.title}</h3>
                <p className="caption">{r.sub}</p>
              </div>
            </button>
          ))}
        </div>
        <button className="btn primary block mt-16" onClick={() => onPick(sel)}>
          ادامه
        </button>
      </div>
    </div>
  )
}

export function ResidentHome({ go, openAI, role, onToggleRole, onBell }) {
  const u = USER.resident
  return (
    <Shell title="پادشارژ" role={role} onToggleRole={onToggleRole} onBell={onBell}>
      <div className="scroll screen stagger">
        <div className="h-greet">سلام، {u.firstName} عزیز 👋</div>
        <div className="unit-pill">
          واحد {faDigits(u.unit)} · طبقه {u.floor} · {BUILDING.name}
        </div>
        <AISuggestionBar text="💡 قبض شهریور هنوز پرداخت نشده. یک‌کلیک پرداخت کنم؟" onClick={() => go('bill')} />
        <div className="grid-2">
          <StatCard
            label="شارژ این ماه"
            value={
              <>
                {formatNum(1515000)}
                <span className="caption"> تومان</span>
              </>
            }
            icon={TrendingDown}
            tone="warn"
            badge={<span className="badge warn">٪۹−</span>}
          />
          <StatCard
            label="پرداخت شده"
            value={
              <>
                {faDigits(0)}
                <span className="caption"> تومان</span>
              </>
            }
            icon={CheckCircle2}
            tone="ok"
          />
          <StatCard
            label="باقیمانده"
            value={
              <>
                {formatNum(1515000)}
                <span className="caption"> تومان</span>
              </>
            }
            icon={Wallet}
            tone="err"
          />
          <StatCard label="مصرف برق" value={`${faDigits(460)} kWh`} icon={Zap} tone="info" />
        </div>

        <div className="card mt-16">
          <div className="flex between center mb-8">
            <b>وضعیت پرداخت شهریور</b>
            <span className="badge warn">مهلت: ۲۵ شهریور</span>
          </div>
          <div className="track">
            <i style={{ width: '2%' }} />
          </div>
          <div className="caption mt-8">
            {faDigits(0)} از {formatToman(1515000)}
          </div>
        </div>

        <div className="section-h">
          <h3>جزئیات شارژ</h3>
        </div>
        <div className="svc-row">
          {SERVICES.map((s) => (
            <button key={s.id} className="svc-item" onClick={() => go('bill')}>
              <ServiceIcon {...s} />
              <b>{s.name}</b>
              <span>{formatNum(s.amount)}</span>
            </button>
          ))}
        </div>

        <div className="section-h">
          <h3>مصرف ۶ ماهه</h3>
          <button className="link" onClick={() => go('usage')}>
            جزئیات
          </button>
        </div>
        <div className="card" onClick={() => go('usage')}>
          <GroupedBarChart
            labels={CONSUMPTION.months}
            series={[
              { key: 'e', color: '#2D9CDB', data: CONSUMPTION.electricity.map((v) => v / 10) },
              { key: 'w', color: '#56CCF2', data: CONSUMPTION.water.map((v) => v * 4) },
              { key: 'g', color: '#F2994A', data: CONSUMPTION.gas.map((v) => v * 2.5) },
            ]}
          />
          <div className="legend">
            <span>
              <i style={{ background: '#2D9CDB' }} /> برق
            </span>
            <span>
              <i style={{ background: '#56CCF2' }} /> آب
            </span>
            <span>
              <i style={{ background: '#F2994A' }} /> گاز
            </span>
          </div>
        </div>

        <div className="section-h">
          <h3>سوابق پرداخت</h3>
          <button className="link" onClick={() => go('bills')}>
            مشاهده همه
          </button>
        </div>
        <div className="card list-card">
          {BILL_HISTORY.slice(0, 3).map((b) => (
            <button key={b.id} className="row press" style={{ width: '100%', textAlign: 'right' }} onClick={() => go('bill', { billId: b.id })}>
              <div className="row-body">
                <b>{b.period}</b>
                <span>{b.date}</span>
              </div>
              <StatusBadge status={b.status} />
              <b className="amount" style={{ fontSize: 12 }}>
                {formatNum(b.amount)}
              </b>
            </button>
          ))}
        </div>

        <div className="section-h">
          <h3>نظرسنجی فعال</h3>
          <button className="link" onClick={() => go('polls')}>
            همه
          </button>
        </div>
        <button className="card press" style={{ width: '100%', textAlign: 'right' }} onClick={() => go('poll', { pollId: 'p1' })}>
          <div className="flex between center">
            <b style={{ fontSize: 13 }}>نصب دوربین مداربسته در پارکینگ</b>
            <span className="badge info">رأی دهید</span>
          </div>
          <p className="caption mt-8">{faDigits(9)} نفر شرکت کرده‌اند · پیشتاز: موافقم</p>
          <div className="track mt-8">
            <i style={{ width: '67%' }} />
          </div>
        </button>

        <div className="ai-card mt-16">
          <b>سوالی دارید؟</b>
          <p className="muted">دستیار هوشمند یا مدیر ساختمان آماده‌اند.</p>
          <div className="btn-row mt-12">
            <button className="btn primary sm" onClick={openAI}>
              دستیار هوشمند
            </button>
            <button className="btn outline sm" onClick={() => go('chat', { threadId: 't2' })}>
              ارتباط با مدیر
            </button>
          </div>
        </div>
      </div>
    </Shell>
  )
}

export function BillsList({ go, role, onToggleRole, onBell }) {
  return (
    <Shell title="قبوض" hideBrand showBack onBack={() => go('home')} role={role} onToggleRole={onToggleRole} onBell={onBell}>
      <div className="scroll screen">
        <AISuggestionBar text="مصرف برقت نسبت به ماه قبل ۹٪ کمتر شده. جزئیات رو ببینم؟" onClick={() => go('usage')} />
        <div className="card list-card">
          {BILL_HISTORY.map((b) => (
            <button key={b.id} className="row" style={{ width: '100%', textAlign: 'right' }} onClick={() => go('bill', { billId: b.id })}>
              <div className="row-body">
                <b>{b.period}</b>
                <span>{b.date}</span>
              </div>
              <StatusBadge status={b.status} />
              <b style={{ fontSize: 13 }}>{formatToman(b.amount)}</b>
            </button>
          ))}
        </div>
      </div>
    </Shell>
  )
}

export function BillDetail({ go, role, onToggleRole, onBell }) {
  return (
    <Shell title="جزئیات قبض" hideBrand showBack onBack={() => go('bills')} role={role} onToggleRole={onToggleRole} onBell={onBell}>
      <div className="scroll screen">
        <div className="flex center" style={{ gap: 8 }}>
          <span className="badge warn" style={{ height: 26, padding: '0 12px', fontSize: 12 }}>
            در انتظار پرداخت
          </span>
        </div>
        <h2 className="h-greet mt-12">{CURRENT_BILL.period}</h2>
        <div className="big-amount">{formatToman(CURRENT_BILL.amount)}</div>
        <p className="caption mt-8">مهلت پرداخت {CURRENT_BILL.deadlineFull}</p>

        <div className="card list-card mt-16">
          {SERVICES.map((s) => (
            <div key={s.id} className="row">
              <ServiceIcon {...s} />
              <div className="row-body">
                <b>{s.name}</b>
                <span>
                  {faDigits(s.usage)} {s.unit}
                </span>
              </div>
              <b>{formatToman(s.amount)}</b>
            </div>
          ))}
        </div>

        <div className="card elev mt-12 flex between center">
          <span>جمع کل</span>
          <b className="big-amount" style={{ fontSize: 18 }}>
            {formatToman(CURRENT_BILL.amount)}
          </b>
        </div>

        <div className="btn-col mt-16">
          <button className="btn primary block" onClick={() => go('payment')}>
            پرداخت آنلاین
          </button>
          <button className="btn outline block">
            <Download size={16} /> دانلود قبض PDF
          </button>
        </div>
        <AISuggestionBar text="رسید پرداخت رو در گروه ساختمان به اشتراک بذارم؟" onClick={() => go('group')} />
      </div>
    </Shell>
  )
}

export function Payment({ go, role, onToggleRole, onBell }) {
  const [method, setMethod] = useState('card')
  const methods = [
    { id: 'card', emoji: '💳', title: 'کارت بانکی', sub: 'پرداخت شتابی آنی', Icon: CreditCard },
    { id: 'transfer', emoji: '🏦', title: 'انتقال بانکی', sub: 'شماره شبا و پیگیری', Icon: Landmark },
    { id: 'wallet', emoji: '👛', title: 'کیف پول', sub: 'موجودی: ۲,۴۰۰,۰۰۰ تومان', Icon: Wallet },
  ]
  return (
    <Shell title="پرداخت" hideBrand showBack onBack={() => go('bill')} role={role} onToggleRole={onToggleRole} onBell={onBell}>
      <div className="scroll screen">
        <div className="card">
          <div className="caption">مبلغ قابل پرداخت</div>
          <div className="big-amount mt-8">{formatToman(1515000)}</div>
          <p className="muted mt-8">
            {BUILDING.name} · واحد {faDigits(5)} · شهریور ۱۴۰۴
          </p>
        </div>
        <div className="section-h">
          <h3>روش پرداخت</h3>
        </div>
        <div className="stack">
          {methods.map((m) => (
            <button key={m.id} className={`pay-method ${method === m.id ? 'on' : ''}`} onClick={() => setMethod(m.id)}>
              <span style={{ fontSize: 20 }}>{m.emoji}</span>
              <div className="row-body">
                <b>{m.title}</b>
                <span>{m.sub}</span>
              </div>
              <div className="radio">{method === m.id && <i />}</div>
            </button>
          ))}
        </div>
        <button className="btn primary block mt-16" onClick={() => go('success')}>
          پرداخت {formatToman(1515000)}
        </button>
      </div>
    </Shell>
  )
}

export function PaymentSuccess({ go, openAI }) {
  return (
    <div className="app-shell">
      <div className="scroll screen">
        <div className="success-wrap">
          <div className="check-anim">
            <Check size={40} strokeWidth={3} />
          </div>
          <h2 className="h-greet">پرداخت موفق</h2>
          <p className="muted">مبلغ {formatToman(1515000)} برای شهریور ۱۴۰۴ ثبت شد.</p>
        </div>
        <div className="card mt-16">
          <div className="row">
            <div className="row-body">
              <b>شماره پیگیری</b>
              <span>{faDigits('140406251029')}</span>
            </div>
          </div>
          <div className="row">
            <div className="row-body">
              <b>واحد</b>
              <span>واحد {faDigits(5)} · {BUILDING.name}</span>
            </div>
          </div>
          <div className="row">
            <div className="row-body">
              <b>تاریخ</b>
              <span>۱۴۰۴/۰۶/۲۵ · ۱۰:۲۹</span>
            </div>
          </div>
        </div>
        <div className="ai-card mt-16">
          <b>رسید در گروه ساختمان به اشتراک گذاشته شود؟</b>
          <div className="btn-row mt-12">
            <button className="btn primary sm" onClick={() => go('group')}>
              بله، بفرست
            </button>
            <button className="btn ghost sm" onClick={() => go('home')}>
              فعلاً نه
            </button>
          </div>
        </div>
        <button className="btn outline block mt-16" onClick={() => go('home')}>
          بازگشت به خانه
        </button>
      </div>
    </div>
  )
}

export function UsageDetail({ go, role, onToggleRole, onBell }) {
  const [tab, setTab] = useState('electricity')
  const map = {
    electricity: { label: 'برق', color: '#2D9CDB', data: CONSUMPTION.electricity, unit: 'kWh', cur: 460, avg: 448, ch: '۹٪−' },
    water: { label: 'آب', color: '#56CCF2', data: CONSUMPTION.water, unit: 'm³', cur: 18, avg: 18.5, ch: '۳٪−' },
    gas: { label: 'گاز', color: '#F2994A', data: CONSUMPTION.gas, unit: 'm³', cur: 32, avg: 28, ch: '۱۴٪+' },
  }
  const t = map[tab]
  return (
    <Shell title="جزئیات مصرف" hideBrand showBack onBack={() => go('home')} role={role} onToggleRole={onToggleRole} onBell={onBell}>
      <div className="scroll screen">
        <div className="seg">
          {Object.entries(map).map(([k, v]) => (
            <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>
              {v.label}
            </button>
          ))}
        </div>
        <div className="card mt-16">
          <AreaChart data={t.data} color={t.color} labels={CONSUMPTION.months} />
        </div>
        <div className="grid-2 mt-12">
          <div className="stat">
            <span className="stat-label">این ماه</span>
            <div className="stat-val">
              {faDigits(t.cur)} {t.unit}
            </div>
          </div>
          <div className="stat">
            <span className="stat-label">میانگین</span>
            <div className="stat-val">
              {faDigits(t.avg)} {t.unit}
            </div>
          </div>
        </div>
        <div className="card mt-12 flex between center">
          <span>تغییر نسبت به ماه قبل</span>
          <span className={`badge ${t.ch.includes('+') ? 'err' : 'ok'}`}>{t.ch}</span>
        </div>
        <div className="section-h">
          <h3>مقایسه ماهانه</h3>
        </div>
        <div className="card">
          <GroupedBarChart
            labels={CONSUMPTION.months}
            series={[{ key: 'c', color: t.color, data: t.data }]}
          />
        </div>
      </div>
    </Shell>
  )
}

export function Reservations({ go, role, onToggleRole, onBell }) {
  return (
    <Shell title="رزرو" role={role} onToggleRole={onToggleRole} onBell={onBell}>
      <div className="scroll screen">
        <AISuggestionBar text="میخوای استخر رو جمعه شب رزرو کنم؟ ظرفیت آزاده." onClick={() => go('reserve-detail', { areaId: 'pool' })} />
        <div className="section-h">
          <h3>فضاهای مشاع</h3>
        </div>
        <div className="grid-2">
          {AREAS.map((a) => (
            <button
              key={a.id}
              className="area-card press"
              onClick={() => a.available && go('reserve-detail', { areaId: a.id })}
              style={{ opacity: a.available ? 1 : 0.55 }}
            >
              <div className="flex between center">
                <span className="em">{a.emoji}</span>
                <span className={`badge ${a.available ? 'ok' : 'gray'}`}>{a.available ? 'در دسترس' : 'غیرفعال'}</span>
              </div>
              <b style={{ fontSize: 13 }}>{a.name}</b>
            </button>
          ))}
        </div>
        <div className="section-h">
          <h3>رزروهای من</h3>
        </div>
        <div className="card list-card">
          {MY_RESERVATIONS.map((r) => (
            <button key={r.id} className="row" style={{ width: '100%', textAlign: 'right' }} onClick={() => go('reserve-detail', { areaId: r.areaId })}>
              <span style={{ fontSize: 22 }}>{r.emoji}</span>
              <div className="row-body">
                <b>{r.area}</b>
                <span>
                  {r.date} · {r.slot}
                </span>
              </div>
              <StatusBadge status={r.status} />
            </button>
          ))}
        </div>
      </div>
    </Shell>
  )
}

export function ReservationDetail({ go, areaId, toast, role, onToggleRole, onBell }) {
  const area = AREAS.find((a) => a.id === areaId) || AREAS[1]
  const [day, setDay] = useState(28)
  const [slot, setSlot] = useState('night')
  const days = Array.from({ length: 31 }, (_, i) => i + 1)
  const startPad = 5
  return (
    <Shell title={`${area.emoji} ${area.name}`} hideBrand showBack onBack={() => go('reserve')} role={role} onToggleRole={onToggleRole} onBell={onBell}>
      <div className="scroll screen">
        <div className="card">
          <div className="flex between center mb-8">
            <b>شهریور ۱۴۰۴</b>
            <span className="caption">امروز {faDigits(25)}</span>
          </div>
          <div className="cal">
            {WEEKDAYS.map((w) => (
              <div key={w} className="wd">
                {w}
              </div>
            ))}
            {Array.from({ length: startPad }).map((_, i) => (
              <div key={`p${i}`} className="day muted" />
            ))}
            {days.map((d) => (
              <button
                key={d}
                className={`day ${d === 25 ? 'today' : ''} ${d === day ? 'sel' : d > 24 ? 'avail' : ''}`}
                onClick={() => setDay(d)}
              >
                {faDigits(d)}
              </button>
            ))}
          </div>
        </div>
        <div className="section-h">
          <h3>بازه زمانی</h3>
        </div>
        <div className="stack">
          {TIME_SLOTS.map((s) => (
            <button key={s.id} className={`pay-method ${slot === s.id ? 'on' : ''}`} onClick={() => setSlot(s.id)}>
              <span>{s.emoji}</span>
              <div className="row-body">
                <b>{s.label}</b>
                <span>{s.time}</span>
              </div>
              <div className="radio">{slot === s.id && <i />}</div>
            </button>
          ))}
        </div>
        <AISuggestionBar text="میخوای استخر رو جمعه شب رزرو کنم — فرم از قبل پر شده." onClick={() => { setDay(28); setSlot('night') }} />
        <button
          className="btn primary block mt-12"
          onClick={() => {
            toast('درخواست رزرو ثبت شد و برای مدیر ارسال گردید.')
            go('reserve')
          }}
        >
          رزرو کنید
        </button>
      </div>
    </Shell>
  )
}

export function Polls({ go, role, onToggleRole, onBell }) {
  const active = POLLS.filter((p) => p.active)
  const past = POLLS.filter((p) => !p.active)
  return (
    <Shell title="نظرسنجی‌ها" hideBrand showBack onBack={() => go('home')} role={role} onToggleRole={onToggleRole} onBell={onBell}>
      <div className="scroll screen">
        <div className="section-h">
          <h3>نظرسنجی‌های فعال</h3>
        </div>
        <div className="stack">
          {active.map((p) => {
            const total = p.options.reduce((a, o) => a + o.votes, 0)
            const lead = [...p.options].sort((a, b) => b.votes - a.votes)[0]
            return (
              <button key={p.id} className="card press" style={{ textAlign: 'right' }} onClick={() => go('poll', { pollId: p.id })}>
                <div className="flex between center">
                  <b style={{ fontSize: 14 }}>{p.title}</b>
                  <span className="badge info">رأی دهید</span>
                </div>
                <p className="caption mt-8">{faDigits(p.participants)} نفر شرکت کرده‌اند</p>
                <div className="track mt-8">
                  <i style={{ width: `${(lead.votes / total) * 100}%` }} />
                </div>
                <p className="caption mt-8">پیشتاز: {lead.text}</p>
              </button>
            )
          })}
        </div>
        <div className="section-h">
          <h3>نظرسنجی‌های گذشته</h3>
        </div>
        <div className="card list-card">
          {past.map((p) => (
            <button key={p.id} className="row" style={{ width: '100%', textAlign: 'right' }} onClick={() => go('poll', { pollId: p.id })}>
              <div className="row-body">
                <b>{p.title}</b>
                <span>
                  نتیجه: {p.result} · {p.endDate}
                </span>
              </div>
              <span className="badge gray">نتایج</span>
            </button>
          ))}
        </div>
      </div>
    </Shell>
  )
}

export function PollDetail({ go, pollId, votes, onVote, role, onToggleRole, onBell }) {
  const poll = POLLS.find((p) => p.id === pollId) || POLLS[0]
  const mine = votes[poll.id]
  const counts = poll.options.map((o) => ({ ...o, votes: o.votes + (mine === o.id ? 1 : 0) }))
  const total = counts.reduce((a, o) => a + o.votes, 0)
  const max = Math.max(...counts.map((o) => o.votes))
  return (
    <Shell title="نظرسنجی" hideBrand showBack onBack={() => go('polls')} role={role} onToggleRole={onToggleRole} onBell={onBell}>
      <div className="scroll screen">
        <h2 style={{ fontSize: 18, fontWeight: 800 }}>{poll.title}</h2>
        <p className="muted mt-8">{poll.description}</p>
        <div className="flex center mt-12" style={{ gap: 8, flexWrap: 'wrap' }}>
          <span className="badge info">{poll.creator}</span>
          <span className="badge gray">پایان: {poll.endDate}</span>
        </div>
        <div className="stack mt-16">
          {counts.map((o) => {
            const pct = Math.round((o.votes / total) * 100)
            const win = mine && o.votes === max
            return (
              <button key={o.id} className={`opt-card ${win ? 'win' : ''}`} onClick={() => poll.active && onVote(poll.id, o.id)}>
                <div className="flex between center">
                  <b style={{ fontSize: 13 }}>{o.text}</b>
                  {mine && (
                    <span className="caption">
                      {faDigits(pct)}٪ · {faDigits(o.votes)} رأی
                    </span>
                  )}
                </div>
                {mine && (
                  <div className="bar">
                    <i style={{ width: `${pct}%` }} />
                  </div>
                )}
              </button>
            )
          })}
        </div>
        <AISuggestionBar text="نتایج نظرسنجی رو در گروه به اشتراک بذار." onClick={() => go('group')} />
      </div>
    </Shell>
  )
}

export function GroupList({ go, role, onToggleRole, onBell, toast }) {
  return (
    <Shell title="گروه ساختمان" role={role} onToggleRole={onToggleRole} onBell={onBell}>
      <div className="scroll screen">
        {role === 'manager' && (
          <button className="btn primary block mb-8" onClick={() => toast('گروه جدید ساخته شد.')}>
            <Plus size={16} /> ایجاد گروه
          </button>
        )}
        <div className="stack">
          {THREADS.map((t) => (
            <button key={t.id} className="thread" onClick={() => go('chat', { threadId: t.id })}>
              <div className="row-body">
                <div className="flex between center">
                  <b style={{ fontSize: 14 }}>{t.title}</b>
                  <span className="caption">{t.time}</span>
                </div>
                <p className="caption mt-8" style={{ overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
                  {t.last}
                </p>
                <div className="flex between center mt-8">
                  <div className="avas">
                    {t.avatars.map((a, i) => (
                      <i key={i} style={{ background: t.colors[i] }}>
                        {a}
                      </i>
                    ))}
                  </div>
                  {t.unread > 0 && <span className="unread">{faDigits(t.unread)}</span>}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </Shell>
  )
}

export function ChatDetail({ go, threadId, role, onToggleRole, onBell }) {
  const thread = THREADS.find((t) => t.id === threadId) || THREADS[0]
  const [msgs, setMsgs] = useState(CHAT_MESSAGES[thread.id] || [])
  return (
    <Shell title={thread.title} hideBrand showBack onBack={() => go('group')} role={role} onToggleRole={onToggleRole} onBell={onBell}>
      <div className="chat-screen">
        <div className="chat-log">
          {msgs.map((m) => (
            <div key={m.id} className={`bubble ${m.me ? 'me' : 'ai'}`}>
              {!m.me && <div className="chat-name">{m.name}</div>}
              {m.text}
              <div className="chat-time">{m.time}</div>
            </div>
          ))}
        </div>
        <form
          className="composer"
          onSubmit={(e) => {
            e.preventDefault()
            const v = e.target.msg.value.trim()
            if (!v) return
            setMsgs((prev) => [...prev, { id: Date.now(), me: true, name: 'علی حسینی', text: v, time: 'الان' }])
            e.target.reset()
          }}
        >
          <button type="button" className="icon-btn" aria-label="پیوست">
            <Paperclip size={18} />
          </button>
          <input name="msg" placeholder="پیام بنویسید…" />
          <button className="send" type="submit" aria-label="ارسال">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 2L11 13" />
              <path d="M22 2L15 22L11 13L2 9L22 2Z" />
            </svg>
          </button>
        </form>
      </div>
    </Shell>
  )
}

export function Profile({ go, role, setRole, theme, setTheme, onToggleRole, onBell }) {
  const u = USER[role] || USER.resident
  const items = [
    { icon: Settings, t: 'تنظیمات', act: () => setTheme(theme === 'dark' ? 'light' : 'dark') },
    { icon: BookOpen, t: 'راهنما', act: () => go('polls') },
    { icon: Info, t: 'درباره پادشارژ', act: () => {} },
    ...(role === 'manager'
      ? [
          { icon: Building2, t: 'مدیریت واحدها', act: () => go('m-home') },
          { icon: Settings, t: 'تنظیمات ساختمان', act: () => {} },
        ]
      : []),
    { icon: LogOut, t: 'خروج', act: () => go('splash') },
  ]
  return (
    <Shell title="پروفایل" role={role} onToggleRole={onToggleRole} onBell={onBell}>
      <div className="scroll screen">
        <div className="card elev" style={{ textAlign: 'center' }}>
          <div className="avatar-lg" style={{ margin: '0 auto 10px' }}>
            {u.initial}
          </div>
          <h2 style={{ fontSize: 18, fontWeight: 800 }}>{u.name}</h2>
          <p className="muted">
            {role === 'manager' ? 'مدیر ساختمان' : role === 'owner' ? 'مالک' : `واحد ${faDigits(u.unit)}`} · {BUILDING.name}
          </p>
          {role === 'manager' && <span className="badge info mt-8">مدیر ساختمان</span>}
        </div>
        <div className="section-h">
          <h3>تغییر نقش</h3>
        </div>
        <div className="seg">
          {[
            ['resident', 'ساکن'],
            ['manager', 'مدیر'],
            ['owner', 'مالک'],
          ].map(([id, lab]) => (
            <button
              key={id}
              className={role === id ? 'on' : ''}
              onClick={() => {
                setRole(id)
                go(id === 'manager' ? 'm-home' : id === 'owner' ? 'o-home' : 'home')
              }}
            >
              {lab}
            </button>
          ))}
        </div>
        <div className="card mt-16 list-card">
          {items.map((it, i) => (
            <button key={i} className="menu-item" onClick={it.act} style={{ width: '100%' }}>
              <it.icon size={18} color="#8B8FA3" />
              <span className="grow" style={{ textAlign: 'right' }}>
                {it.t}
                {it.t === 'تنظیمات' && <span className="caption"> · حالت {theme === 'dark' ? 'تاریک' : 'روشن'}</span>}
              </span>
            </button>
          ))}
        </div>
      </div>
    </Shell>
  )
}

export function ManagerHome({ go, role, onToggleRole, onBell }) {
  const paid = UNITS.filter((u) => u.status === 'paid').length
  const pending = UNITS.filter((u) => u.status === 'pending').length
  const overdue = UNITS.filter((u) => u.status === 'overdue').length
  return (
    <Shell title="پادشارژ" role={role} onToggleRole={onToggleRole} onBell={onBell}>
      <div className="scroll screen stagger">
        <div className="h-greet">سلام، محمد عزیز 👋</div>
        <div className="unit-pill">مدیر · {BUILDING.name} · {faDigits(12)} واحد</div>
        <AISuggestionBar text="💡 ۲ واحد هنوز تسویه نکردن. پیامک یادآوری بفرستم؟" onClick={() => go('unit', { unitId: 10 })} />
        <div className="grid-2">
          <StatCard label="کل واحدها" value={faDigits(12)} icon={Home} tone="info" />
          <StatCard label="تسویه شده" value={faDigits(paid)} icon={CheckCircle2} tone="ok" />
          <StatCard label="در انتظار" value={faDigits(pending)} icon={Clock} tone="warn" />
          <StatCard label="معوق" value={faDigits(overdue)} icon={AlertTriangle} tone="err" />
        </div>
        <div className="card mt-16">
          <div className="flex between center mb-8">
            <b>پیشرفت وصولی</b>
            <span className="badge info">{faDigits(73)}٪</span>
          </div>
          <div className="track">
            <i style={{ width: '73%' }} />
          </div>
          <p className="caption mt-8">{formatToman(12800000)} از {formatToman(17500000)} وصول شده</p>
        </div>
        <div className="btn-row mt-12">
          <button className="btn primary sm" onClick={() => go('generate')}>
            📄 صدور قبض
          </button>
          <button className="btn outline sm" onClick={() => go('unit', { unitId: 10 })}>
            📨 یادآوری
          </button>
          <button className="btn outline sm">💬 پیامک</button>
        </div>
        <div className="section-h">
          <h3>روند وصولی</h3>
        </div>
        <div className="card">
          <GroupedBarChart
            labels={COLLECTION_TREND.months}
            series={[
              { key: 'c', color: '#2D9CDB', data: COLLECTION_TREND.collected },
              { key: 't', color: '#C9CDD8', data: COLLECTION_TREND.total },
            ]}
          />
          <div className="legend">
            <span>
              <i style={{ background: '#2D9CDB' }} /> وصولی
            </span>
            <span>
              <i style={{ background: '#C9CDD8' }} /> کل شارژ
            </span>
          </div>
        </div>
        <div className="section-h">
          <h3>واحدها</h3>
          <button className="link" onClick={() => go('reports')}>
            گزارش‌ها
          </button>
        </div>
        <div className="card">
          {UNITS.map((u) => (
            <button key={u.id} className="unit-row" style={{ width: '100%', textAlign: 'right' }} onClick={() => go('unit', { unitId: u.id })}>
              <b>{faDigits(u.unit)}</b>
              <div>
                <b style={{ fontSize: 12 }}>{u.name}</b>
                <div className="caption">طبقه {u.floor}</div>
              </div>
              <span style={{ fontSize: 11, fontWeight: 700 }}>{formatNum(u.amount)}</span>
              <StatusBadge status={u.status} />
            </button>
          ))}
        </div>
      </div>
    </Shell>
  )
}

export function UnitDetail({ go, unitId, toast, role, onToggleRole, onBell }) {
  const u = UNITS.find((x) => x.id === unitId) || UNITS[4]
  return (
    <Shell title={`واحد ${faDigits(u.unit)}`} hideBrand showBack onBack={() => go('m-home')} role={role} onToggleRole={onToggleRole} onBell={onBell}>
      <div className="scroll screen">
        <div className="card">
          <div className="flex center" style={{ gap: 12 }}>
            <div className="avatar-lg" style={{ width: 52, height: 52, fontSize: 20 }}>
              {u.name[0]}
            </div>
            <div>
              <b>{u.name}</b>
              <div className="caption">
                واحد {faDigits(u.unit)} · طبقه {u.floor}
              </div>
              <div className="caption">{u.phone}</div>
            </div>
          </div>
        </div>
        <div className="card mt-12">
          <div className="flex between center mb-8">
            <b>وضعیت پرداخت شهریور</b>
            <StatusBadge status={u.status} />
          </div>
          <div className="track">
            <i style={{ width: u.status === 'paid' ? '100%' : '0%' }} />
          </div>
          <p className="caption mt-8">{u.status === 'paid' ? 'پرداخت در ۱۴۰۴/۰۶/۰۸' : 'پرداخت نشده'}</p>
        </div>
        <div className="section-h">
          <h3>قبوض اخیر</h3>
        </div>
        <div className="card list-card">
          {BILL_HISTORY.slice(0, 3).map((b) => (
            <div key={b.id} className="row">
              <div className="row-body">
                <b>{b.period}</b>
                <span>{b.date}</span>
              </div>
              <StatusBadge status={u.status === 'paid' && b.id !== 'b-1404-06' ? 'paid' : b.id === 'b-1404-06' ? u.status : 'paid'} />
            </div>
          ))}
        </div>
        <div className="btn-col mt-16">
          <button className="btn primary block" onClick={() => toast('پیام برای ' + u.name + ' ارسال شد.')}>
            <MessageCircle size={16} /> ارسال پیام
          </button>
          <button className="btn outline block" onClick={() => toast('یادآوری پیامکی ارسال شد.')}>
            ارسال یادآوری
          </button>
          <button className="btn ghost block" onClick={() => toast('پرداخت دستی ثبت شد.')}>
            ثبت پرداخت دستی
          </button>
        </div>
      </div>
    </Shell>
  )
}

export function BillGeneration({ go, toast, role, onToggleRole, onBell }) {
  const [items, setItems] = useState(SERVICES.map((s) => ({ ...s })))
  const total = items.reduce((a, s) => a + Number(s.amount), 0)
  return (
    <Shell title="صدور قبض" hideBrand showBack onBack={() => go('m-home')} role={role} onToggleRole={onToggleRole} onBell={onBell}>
      <div className="scroll screen">
        <div className="card list-card">
          {items.map((s, i) => (
            <div key={s.id} className="row">
              <ServiceIcon {...s} />
              <div className="row-body">
                <b>{s.name}</b>
              </div>
              <input
                className="field"
                style={{ width: 110, textAlign: 'left', padding: '8px 10px' }}
                value={s.amount}
                onChange={(e) => {
                  const next = [...items]
                  next[i] = { ...s, amount: Number(e.target.value) || 0 }
                  setItems(next)
                }}
              />
            </div>
          ))}
        </div>
        <details className="card mt-12">
          <summary style={{ fontWeight: 700, cursor: 'pointer' }}>خلاصه هر واحد</summary>
          <p className="muted mt-8">مبلغ هر واحد: {formatToman(total)}</p>
          <p className="caption">۱۲ واحد × این مبلغ = {formatToman(total * 12)}</p>
        </details>
        <div className="card elev mt-12 flex between center">
          <span>جمع هر واحد</span>
          <b>{formatToman(total)}</b>
        </div>
        <div className="btn-col mt-16">
          <button className="btn primary block" onClick={() => toast('قبوض مهر برای ۱۲ واحد صادر شد.')}>
            📄 صدور قبض
          </button>
          <button className="btn outline block" onClick={() => toast('فایل اکسل بارگذاری شد.')}>
            <Upload size={16} /> ورود از اکسل
          </button>
          <button className="btn outline block" onClick={() => toast('خروجی اکسل آماده شد.')}>
            <Download size={16} /> خروجی اکسل
          </button>
        </div>
      </div>
    </Shell>
  )
}

export function ReservationApproval({ go, toast, role, onToggleRole, onBell }) {
  const [tab, setTab] = useState('pending')
  const [pending, setPending] = useState(PENDING_RESERVATIONS)
  const data = tab === 'pending' ? pending : tab === 'ok' ? APPROVED_RESERVATIONS : REJECTED_RESERVATIONS
  return (
    <Shell title="مدیریت رزروها" hideBrand showBack onBack={() => go('m-home')} role={role} onToggleRole={onToggleRole} onBell={onBell}>
      <div className="scroll screen">
        <div className="seg">
          {[
            ['pending', 'در انتظار'],
            ['ok', 'تأیید شده'],
            ['no', 'رد شده'],
          ].map(([id, lab]) => (
            <button key={id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>
              {lab}
            </button>
          ))}
        </div>
        <div className="stack mt-16">
          {data.map((r) => (
            <div key={r.id} className="card">
              <div className="flex between center">
                <b>
                  {r.emoji} {r.area}
                </b>
                {tab !== 'pending' && <StatusBadge status={tab === 'ok' ? 'approved' : 'rejected'} />}
              </div>
              <p className="caption mt-8">
                {r.date} · {r.slot}
              </p>
              <p className="muted">
                {r.resident} · واحد {faDigits(r.unit)}
              </p>
              {tab === 'pending' && (
                <div className="btn-row mt-12">
                  <button
                    className="btn success sm"
                    onClick={() => {
                      setPending((p) => p.filter((x) => x.id !== r.id))
                      toast('رزرو تأیید شد.')
                    }}
                  >
                    تأیید
                  </button>
                  <button
                    className="btn danger sm"
                    onClick={() => {
                      setPending((p) => p.filter((x) => x.id !== r.id))
                      toast('رزرو رد شد.')
                    }}
                  >
                    رد
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </Shell>
  )
}

export function CreatePoll({ go, toast, role, onToggleRole, onBell }) {
  const [opts, setOpts] = useState(['موافقم', 'مخالفم'])
  return (
    <Shell title="ایجاد نظرسنجی" hideBrand showBack onBack={() => go('m-home')} role={role} onToggleRole={onToggleRole} onBell={onBell}>
      <div className="scroll screen">
        <label className="caption">عنوان</label>
        <input className="field mt-8" defaultValue="نصب آیفون تصویری جدید" />
        <label className="caption" style={{ display: 'block', marginTop: 12 }}>
          توضیحات
        </label>
        <textarea className="textarea mt-8" defaultValue="آیا با تعویض آیفون‌های قدیمی لابی موافق هستید؟" />
        <div className="section-h">
          <h3>گزینه‌ها</h3>
        </div>
        {opts.map((o, i) => (
          <div key={i} className="input-row">
            <input
              className="field"
              value={o}
              onChange={(e) => {
                const n = [...opts]
                n[i] = e.target.value
                setOpts(n)
              }}
            />
            {opts.length > 2 && (
              <button className="icon-btn" onClick={() => setOpts(opts.filter((_, j) => j !== i))}>
                <Trash2 size={16} />
              </button>
            )}
          </div>
        ))}
        {opts.length < 5 && (
          <button className="btn ghost sm" onClick={() => setOpts([...opts, ''])}>
            + افزودن گزینه
          </button>
        )}
        <label className="caption" style={{ display: 'block', marginTop: 16 }}>
          تاریخ پایان
        </label>
        <input className="field mt-8" placeholder="۱۴۰۴/۰۷/۱۰" defaultValue="۱۴۰۴/۰۷/۱۰" />
        <button
          className="btn primary block mt-16"
          onClick={() => {
            toast('نظرسنجی ایجاد شد.')
            go('polls')
          }}
        >
          ایجاد نظرسنجی
        </button>
      </div>
    </Shell>
  )
}

export function Reports({ go, toast, role, onToggleRole, onBell, openAI }) {
  return (
    <Shell title="گزارش‌ها و تحلیل" hideBrand showBack onBack={() => go('m-home')} role={role} onToggleRole={onToggleRole} onBell={onBell}>
      <div className="scroll screen">
        <AISuggestionBar text="مصرف برق واحد ۶ غیرعادی بالاست. جزئیات را در گزارش ببینم؟" onClick={openAI} />
        <div className="grid-2">
          <StatCard label="وصول شده" value={formatNum(12800000)} icon={CheckCircle2} tone="ok" />
          <StatCard label="باقیمانده" value={formatNum(4700000)} icon={Wallet} tone="err" />
        </div>
        <div className="card mt-12 flex between center">
          <span>نرخ وصولی</span>
          <b>{faDigits(73)}٪</b>
        </div>
        <div className="section-h">
          <h3>هزینه تأسیسات</h3>
        </div>
        <div className="card">
          <LineChart
            labels={UTILITY_COST.months}
            series={[
              { key: 'e', color: '#2D9CDB', data: UTILITY_COST.electricity },
              { key: 'w', color: '#56CCF2', data: UTILITY_COST.water },
              { key: 'g', color: '#F2994A', data: UTILITY_COST.gas },
            ]}
          />
          <div className="legend">
            <span>
              <i style={{ background: '#2D9CDB' }} /> برق
            </span>
            <span>
              <i style={{ background: '#56CCF2' }} /> آب
            </span>
            <span>
              <i style={{ background: '#F2994A' }} /> گاز
            </span>
          </div>
        </div>
        <div className="section-h">
          <h3>نرخ وصول ماهانه</h3>
        </div>
        <div className="card">
          <GroupedBarChart
            labels={COLLECTION_TREND.months}
            series={[{ key: 'r', color: '#2D9CDB', data: COLLECTION_TREND.collected.map((c, i) => (c / COLLECTION_TREND.total[i]) * 100) }]}
          />
        </div>
        <div className="btn-col mt-16">
          <button className="btn outline block" onClick={() => toast('خروجی قبوض آماده شد.')}>
            <FileSpreadsheet size={16} /> خروجی قبوض
          </button>
          <button className="btn outline block" onClick={() => toast('خروجی اطلاعات ساکنین آماده شد.')}>
            <FileSpreadsheet size={16} /> خروجی اطلاعات ساکنین
          </button>
        </div>
      </div>
    </Shell>
  )
}

export function OwnerHome({ go, role, onToggleRole, onBell }) {
  const u = USER.owner
  return (
    <Shell title="پادشارژ" role={role} onToggleRole={onToggleRole} onBell={onBell}>
      <div className="scroll screen stagger">
        <div className="h-greet">سلام، {u.firstName} عزیز 👋</div>
        <div className="unit-pill">مالک · سبد املاک</div>
        <AISuggestionBar text="وصولی گلستان این ماه ۷۳٪ است. گزارش درآمد را باز کنم؟" onClick={() => go('reports')} />
        <div className="grid-2">
          <StatCard label="درآمد وصول‌شده" value={formatNum(20200000)} icon={CheckCircle2} tone="ok" />
          <StatCard label="در انتظار" value={formatNum(5900000)} icon={Clock} tone="warn" />
        </div>
        <div className="section-h">
          <h3>سبد املاک</h3>
        </div>
        <div className="stack">
          {OWNER_PROPERTIES.map((p) => (
            <button key={p.id} className="card prop-card press" style={{ textAlign: 'right' }} onClick={() => go('m-home')}>
              <div className="flex between center">
                <h4>{p.name}</h4>
                <span className="badge info">{p.city}</span>
              </div>
              <p className="caption mt-8">{faDigits(p.units)} واحد</p>
              <div className="flex between mt-12">
                <span className="caption">وصولی</span>
                <b>{formatToman(p.income)}</b>
              </div>
              <div className="flex between">
                <span className="caption">باقیمانده</span>
                <b style={{ color: 'var(--brand-error)' }}>{formatToman(p.pending)}</b>
              </div>
            </button>
          ))}
        </div>
        <div className="section-h">
          <h3>تفکیک هزینه</h3>
        </div>
        <div className="card">
          <GroupedBarChart
            labels={CONSUMPTION.months}
            series={[
              { key: 'e', color: '#2D9CDB', data: [4.1, 4.4, 4.8, 5.2, 5.5, 5.0] },
              { key: 'o', color: '#F2C94C', data: [2.2, 2.1, 2.0, 2.3, 2.4, 2.2] },
            ]}
          />
        </div>
      </div>
    </Shell>
  )
}

export { PhoneIco }
</div>
    </Shell>
  )
}


