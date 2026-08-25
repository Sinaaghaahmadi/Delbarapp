import { useState } from 'react'
import { Phone, BottomNav, AIFAB, AIPanel, StatusBar } from './components'
import { Logo } from './icons'
import { AI_CONTEXT, SCREEN_CATALOG } from './data'
import {
  Splash,
  RoleSelect,
  ResidentHome,
  BillsList,
  BillDetail,
  Payment,
  PaymentSuccess,
  UsageDetail,
  Reservations,
  ReservationDetail,
  Polls,
  PollDetail,
  GroupList,
  ChatDetail,
  Profile,
  ManagerHome,
  UnitDetail,
  BillGeneration,
  ReservationApproval,
  CreatePoll,
  Reports,
  OwnerHome,
} from './screens'

const TAB_SCREENS = {
  home: { resident: 'home', manager: 'm-home', owner: 'o-home' },
  bills: { resident: 'bills', manager: 'generate', owner: 'bills' },
  reserve: { resident: 'reserve', manager: 'approve', owner: 'reserve' },
  group: { resident: 'group', manager: 'group', owner: 'group' },
  profile: { resident: 'profile', manager: 'profile', owner: 'profile' },
}

const SCREEN_TAB = {
  home: 'home',
  bills: 'bills',
  bill: 'bills',
  payment: 'bills',
  success: 'bills',
  usage: 'home',
  reserve: 'reserve',
  'reserve-detail': 'reserve',
  polls: 'home',
  poll: 'home',
  group: 'group',
  chat: 'group',
  profile: 'profile',
  'm-home': 'home',
  unit: 'home',
  generate: 'bills',
  approve: 'reserve',
  'create-poll': 'home',
  reports: 'home',
  'o-home': 'home',
}

const NO_CHROME = new Set(['splash', 'role'])

function aiKey(screen, role) {
  if (screen === 'm-home' || (role === 'manager' && screen === 'home')) return 'manager'
  if (['home', 'o-home'].includes(screen)) return 'home'
  if (['bills', 'bill'].includes(screen)) return 'bills'
  if (['payment', 'success'].includes(screen)) return 'payment'
  if (['reserve', 'reserve-detail', 'approve'].includes(screen)) return 'reserve'
  if (['polls', 'poll', 'create-poll'].includes(screen)) return 'polls'
  if (['group', 'chat'].includes(screen)) return 'group'
  if (['reports', 'generate', 'unit'].includes(screen)) return 'reports'
  if (screen === 'profile') return 'profile'
  return 'default'
}

function replyFor(text, chipId, screen) {
  const t = (text || '') + ' ' + (chipId || '')
  if (/pay|پرداخت/.test(t))
    return 'قبض شهریور به مبلغ ۱,۵۱۵,۰۰۰ تومان آماده‌ست. با تأیید شما پرداخت می‌کنم و رسید را در گروه ساختمان می‌فرستم. انجام بدم؟'
  if (/sms|یادآور|پیامک/.test(t))
    return '۲ واحد معوق پیدا کردم: واحد ۱۰ لیلا محمودی و واحد ۱۲ نازنین قاسمی. متن پیامک: «سلام، شارژ شهریور هنوز تسویه نشده.» بفرستم؟'
  if (/pool|استخر|رزرو|book/.test(t))
    return 'استخر جمعه ۱۴۰۴/۰۶/۲۸ بازه شب ۱۸ تا ۲۲ آزاده. رزرو را به نام علی حسینی واحد ۵ ثبت کنم؟'
  if (/excel|خروجی/.test(t))
    return 'فایل اکسل قبوض شهریور با ۱۲ ردیف آماده شد ✅ لینک دانلود را برایت می‌فرستم. خروجی ساکنین را هم می‌خواهی؟'
  if (/نظرسنجی|poll|رأی|رای/.test(t))
    return 'نظرسنجی دوربین: ۶ موافق، ۲ مخالف، ۱ ممتنع از ۹ رأی. نتایج را در گروه «دوربین مداربسته» به اشتراک بگذارم؟'
  if (/خلاصه|summary/.test(t))
    return 'خلاصه گروه دوربین: ساکنین روی ۴ دوربین توافق نسبی دارند. مدیر گفته تا ۱۰ مهر رأی باز است. پیشنهاد می‌کنم یک نظرسنجی رسمی بسازی.'
  if (/مصرف|usage|compare|برق/.test(t))
    return 'برق شهریور ۴۶۰ کیلووات‌ساعت است — ۹٪ کمتر از مرداد. آب پایدار مانده و گاز کمی بالا رفته. نمودار شش‌ماهه را باز کنم؟'
  if (/dark|تاریک/.test(t)) return 'حالت تاریک از پروفایل → تنظیمات قابل تغییر است. اگر بخواهی همین الان عوضش می‌کنم.'
  return 'انجام می‌دهم. اگر بخواهی همین حالا قبض را پرداخت می‌کنم، فضا رزرو می‌کنم، یا یادآوری می‌فرستم. کدام را انجام بدهم؟'
}

export default function App() {
  const [theme, setTheme] = useState('light')
  const [role, setRole] = useState('resident')
  const [screen, setScreen] = useState('splash')
  const [stack, setStack] = useState([])
  const [params, setParams] = useState({})
  const [aiOpen, setAiOpen] = useState(false)
  const [aiMsgs, setAiMsgs] = useState([])
  const [votes, setVotes] = useState({})
  const [toast, setToast] = useState('')

  const showToast = (t) => {
    setToast(t)
    setTimeout(() => setToast(''), 2200)
  }

  const go = (id, p = {}) => {
    setStack((s) => [...s, { screen, params }])
    setScreen(id)
    setParams(p)
    setAiOpen(false)
  }

  const jump = (id) => {
    setStack([])
    setScreen(id)
    setParams({})
    setAiOpen(false)
    if (id.startsWith('m-') || ['unit', 'generate', 'approve', 'create-poll', 'reports'].includes(id)) setRole('manager')
    if (id === 'o-home') setRole('owner')
    if (['home', 'bills', 'bill', 'payment', 'success', 'usage'].includes(id)) setRole((r) => (r === 'manager' && id === 'home' ? 'resident' : r))
  }

  const back = () => {
    setStack((s) => {
      const next = [...s]
      const prev = next.pop()
      if (prev) {
        setScreen(prev.screen)
        setParams(prev.params || {})
      }
      return next
    })
  }

  const homeOf = (r = role) => (r === 'manager' ? 'm-home' : r === 'owner' ? 'o-home' : 'home')

  const pickRole = (r) => {
    setRole(r)
    go(homeOf(r))
  }

  const toggleRole = () => {
    const order = ['resident', 'manager', 'owner']
    const next = order[(order.indexOf(role) + 1) % 3]
    setRole(next)
    setScreen(homeOf(next))
    setStack([])
  }

  const onTab = (tab) => {
    const id = TAB_SCREENS[tab][role]
    setStack([])
    setScreen(id)
    setParams({})
  }

  const ctx = AI_CONTEXT[aiKey(screen, role)]
  const tab = SCREEN_TAB[screen] || 'home'
  const chrome = !NO_CHROME.has(screen)

  const openAI = (seed) => {
    setAiMsgs([{ role: 'ai', text: seed || ctx.greet }])
    setAiOpen(true)
  }

  const sendAI = (text, chipId) => {
    setAiMsgs((m) => [...m, { role: 'user', text }, { role: 'ai', text: replyFor(text, chipId, screen) }])
    if (chipId === 'pay' || /پرداخت کن/.test(text)) setTimeout(() => go('payment'), 500)
    if (chipId === 'pool' || chipId === 'book') setTimeout(() => go('reserve-detail', { areaId: 'pool' }), 400)
    if (chipId === 'usage' || chipId === 'compare') setTimeout(() => go('usage'), 400)
    if (chipId === 'bills') setTimeout(() => go('generate'), 400)
    if (chipId === 'excel') setTimeout(() => go('reports'), 400)
    if (chipId === 'dark') setTheme((th) => (th === 'dark' ? 'light' : 'dark'))
    if (chipId === 'role') toggleRole()
    if (chipId === 'vote') setTimeout(() => go('poll', { pollId: 'p1' }), 400)
    if (chipId === 'create' || chipId === 'poll') setTimeout(() => go(role === 'manager' ? 'create-poll' : 'polls'), 400)
  }

  const shell = {
    go,
    openAI: () => openAI(),
    role,
    setRole,
    theme,
    setTheme,
    onToggleRole: toggleRole,
    onBell: () => openAI('۳ اعلان جدید: قبض شهریور، رزرو استخر در انتظار تأیید، و ۳ پیام در گروه دوربین.'),
    toast: showToast,
    votes,
    onVote: (pid, oid) => setVotes((v) => ({ ...v, [pid]: oid })),
    areaId: params.areaId,
    pollId: params.pollId,
    threadId: params.threadId,
    unitId: params.unitId,
  }

  const view = useMemo(() => {
    switch (screen) {
      case 'splash':
        return <Splash onStart={() => go('role')} />
      case 'role':
        return <RoleSelect onPick={pickRole} />
      case 'home':
        return <ResidentHome {...shell} />
      case 'bills':
        return <BillsList {...shell} />
      case 'bill':
        return <BillDetail {...shell} />
      case 'payment':
        return <Payment {...shell} />
      case 'success':
        return <PaymentSuccess {...shell} />
      case 'usage':
        return <UsageDetail {...shell} />
      case 'reserve':
        return <Reservations {...shell} />
      case 'reserve-detail':
        return <ReservationDetail {...shell} />
      case 'polls':
        return <Polls {...shell} />
      case 'poll':
        return <PollDetail {...shell} />
      case 'group':
        return <GroupList {...shell} />
      case 'chat':
        return <ChatDetail {...shell} />
      case 'profile':
        return <Profile {...shell} />
      case 'm-home':
        return <ManagerHome {...shell} />
      case 'unit':
        return <UnitDetail {...shell} />
      case 'generate':
        return <BillGeneration {...shell} />
      case 'approve':
        return <ReservationApproval {...shell} />
      case 'create-poll':
        return <CreatePoll {...shell} />
      case 'reports':
        return <Reports {...shell} />
      case 'o-home':
        return <OwnerHome {...shell} />
      default:
        return <ResidentHome {...shell} />
    }
  }, [screen, role, theme, params, votes])

  const groups = [...new Set(SCREEN_CATALOG.map((s) => s.group))]

  return (
    <div className="stage">
      <aside className="stage-side">
        <div className="brand-lockup">
          <Logo size={44} />
          <div>
            <h1>پادشارژ</h1>
            <p>AI-native charge platform</p>
          </div>
        </div>
        <div className="side-card">
          <h3>نقش</h3>
          <div className="chip-row">
            {[
              ['resident', 'ساکن'],
              ['manager', 'مدیر'],
              ['owner', 'مالک'],
            ].map(([id, lab]) => (
              <button
                key={id}
                className={`ext-chip ${role === id ? 'active' : ''}`}
                onClick={() => {
                  setRole(id)
                  setScreen(homeOf(id))
                  setStack([])
                }}
              >
                {lab}
              </button>
            ))}
          </div>
        </div>
        <div className="side-card">
          <h3>نمایش</h3>
          <div className="chip-row">
            <button className={`ext-chip ${theme === 'light' ? 'active' : ''}`} onClick={() => setTheme('light')}>
              روشن
            </button>
            <button className={`ext-chip ${theme === 'dark' ? 'active' : ''}`} onClick={() => setTheme('dark')}>
              تاریک
            </button>
          </div>
        </div>
        <p className="hint">
          موکاپ تعاملی اندروید با فلسفه AI-First. روی تب‌ها، قبوض، رزرو، نظرسنجی و دکمه بنفش دستیار هوشمند بزنید.
        </p>
      </aside>

      <div className="stage-center">
        <Phone theme={theme}>
          <StatusBar />
          {view}
          {chrome && (
            <>
              <AIFAB onClick={() => openAI()} />
              <BottomNav tab={tab} onChange={onTab} unread={4} />
            </>
          )}
          <AIPanel
            open={aiOpen}
            onClose={() => setAiOpen(false)}
            ctx={ctx}
            messages={aiMsgs}
            onSend={(t) => sendAI(t)}
            onChip={(c) => sendAI(c.label, c.id)}
          />
          {toast && <div className="toast">{toast}</div>}
        </Phone>
      </div>

      <aside className="stage-rail">
        <div className="side-card" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          <h3>۲۲ صفحه موکاپ</h3>
          <div className="catalog">
            {groups.map((g) => (
              <div key={g}>
                <div className="cat-group">{g}</div>
                {SCREEN_CATALOG.filter((s) => s.group === g).map((s, i) => (
                  <button key={s.id} className={`cat-item ${screen === s.id ? 'active' : ''}`} onClick={() => jump(s.id)}>
                    {s.label}
                    <span>{String(i + 1).padStart(2, '0')}</span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  )
}
