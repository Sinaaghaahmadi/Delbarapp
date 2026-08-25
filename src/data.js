export const BUILDING = {
  name: 'ساختمان گلستان',
  address: 'تهران، زعفرانیه',
  units: 12,
  floors: 4,
}

export const USER = {
  resident: {
    name: 'علی حسینی',
    firstName: 'علی',
    unit: '۵',
    floor: 'سوم',
    phone: '۰۹۱۲۳۴۵۶۷۸۹',
    initial: 'ع',
  },
  manager: {
    name: 'محمد رضایی',
    firstName: 'محمد',
    unit: '۱',
    floor: 'همکف',
    phone: '۰۹۱۲۱۱۱۲۲۳۳',
    initial: 'م',
  },
  owner: {
    name: 'زهرا احمدی',
    firstName: 'زهرا',
    unit: '—',
    floor: '—',
    phone: '۰۹۱۹۸۷۶۵۴۳۲',
    initial: 'ز',
  },
}

export const SERVICES = [
  { id: 'electricity', name: 'برق', unit: 'kWh', usage: 460, amount: 420000, gradient: 'var(--grad-electricity)', icon: 'zap' },
  { id: 'water', name: 'آب', unit: 'm³', usage: 18, amount: 185000, gradient: 'var(--grad-water)', icon: 'droplets' },
  { id: 'gas', name: 'گاز', unit: 'm³', usage: 32, amount: 210000, gradient: 'var(--grad-gas)', icon: 'flame' },
  { id: 'council', name: 'شارژ شورا', unit: 'ماه', usage: 1, amount: 350000, gradient: 'var(--grad-council)', icon: 'building' },
  { id: 'janitor', name: 'نظافت', unit: 'ماه', usage: 1, amount: 150000, gradient: 'var(--grad-janitor)', icon: 'sparkles' },
  { id: 'elevator', name: 'آسانسور', unit: 'ماه', usage: 1, amount: 120000, gradient: 'var(--grad-elevator)', icon: 'arrow-up-down' },
  { id: 'green', name: 'فضای سبز', unit: 'ماه', usage: 1, amount: 80000, gradient: 'var(--grad-green)', icon: 'leaf' },
]

export const CURRENT_BILL = {
  id: 'b-1404-06',
  period: 'شهریور ۱۴۰۴',
  periodShort: 'شهریور',
  year: '۱۴۰۴',
  amount: 1515000,
  paid: 0,
  status: 'pending',
  deadline: '۲۵ شهریور',
  deadlineFull: '۱۴۰۴/۰۶/۲۵',
  items: SERVICES,
}

export const BILL_HISTORY = [
  { id: 'b-1404-06', period: 'شهریور ۱۴۰۴', date: '۱۴۰۴/۰۶/۰۱', amount: 1515000, status: 'pending' },
  { id: 'b-1404-05', period: 'مرداد ۱۴۰۴', date: '۱۴۰۴/۰۵/۰۳', amount: 1660000, status: 'paid' },
  { id: 'b-1404-04', period: 'تیر ۱۴۰۴', date: '۱۴۰۴/۰۴/۰۲', amount: 1480000, status: 'paid' },
  { id: 'b-1404-03', period: 'خرداد ۱۴۰۴', date: '۱۴۰۴/۰۳/۰۱', amount: 1390000, status: 'paid' },
  { id: 'b-1404-02', period: 'اردیبهشت ۱۴۰۴', date: '۱۴۰۴/۰۲/۰۲', amount: 1425000, status: 'paid' },
  { id: 'b-1404-01', period: 'فروردین ۱۴۰۴', date: '۱۴۰۴/۰۱/۰۴', amount: 1310000, status: 'overdue' },
]

export const CONSUMPTION = {
  months: ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور'],
  electricity: [390, 410, 445, 480, 505, 460],
  water: [16, 17, 19, 21, 20, 18],
  gas: [48, 36, 22, 14, 18, 32],
}

export const AREAS = [
  { id: 'roof', name: 'سقف سبز', emoji: '🌿', available: true },
  { id: 'pool', name: 'استخر', emoji: '🏊', available: true },
  { id: 'hall', name: 'سالن اجتماعات', emoji: '🏛️', available: true },
  { id: 'gym', name: 'سالن ورزشی', emoji: '🏋️', available: true },
  { id: 'lobby', name: 'لابی', emoji: '🏠', available: false },
  { id: 'parking', name: 'پارکینگ مهمان', emoji: '🅿️', available: true },
]

export const TIME_SLOTS = [
  { id: 'morning', label: 'صبح', time: '۸:۰۰ - ۱۲:۰۰', emoji: '🌅' },
  { id: 'afternoon', label: 'بعدازظهر', time: '۱۴:۰۰ - ۱۸:۰۰', emoji: '☀️' },
  { id: 'night', label: 'شب', time: '۱۸:۰۰ - ۲۲:۰۰', emoji: '🌙' },
]

export const MY_RESERVATIONS = [
  { id: 'r1', areaId: 'pool', area: 'استخر', emoji: '🏊', date: '۱۴۰۴/۰۶/۲۸', slot: 'شب · ۱۸:۰۰ - ۲۲:۰۰', status: 'pending' },
  { id: 'r2', areaId: 'roof', area: 'سقف سبز', emoji: '🌿', date: '۱۴۰۴/۰۶/۲۰', slot: 'بعدازظهر · ۱۴:۰۰ - ۱۸:۰۰', status: 'approved' },
  { id: 'r3', areaId: 'hall', area: 'سالن اجتماعات', emoji: '🏛️', date: '۱۴۰۴/۰۵/۱۲', slot: 'شب · ۱۸:۰۰ - ۲۲:۰۰', status: 'rejected' },
]

export const PENDING_RESERVATIONS = [
  { id: 'pr1', area: 'استخر', emoji: '🏊', date: '۱۴۰۴/۰۶/۲۸', slot: 'شب · ۱۸:۰۰ - ۲۲:۰۰', resident: 'علی حسینی', unit: '۵' },
  { id: 'pr2', area: 'سقف سبز', emoji: '🌿', date: '۱۴۰۴/۰۶/۲۹', slot: 'صبح · ۸:۰۰ - ۱۲:۰۰', resident: 'سارا کریمی', unit: '۸' },
  { id: 'pr3', area: 'سالن ورزشی', emoji: '🏋️', date: '۱۴۰۴/۰۶/۲۷', slot: 'بعدازظهر · ۱۴:۰۰ - ۱۸:۰۰', resident: 'رضا محمدی', unit: '۳' },
]

export const APPROVED_RESERVATIONS = [
  { id: 'ar1', area: 'سقف سبز', emoji: '🌿', date: '۱۴۰۴/۰۶/۲۰', slot: 'بعدازظهر · ۱۴:۰۰ - ۱۸:۰۰', resident: 'علی حسینی', unit: '۵' },
  { id: 'ar2', area: 'استخر', emoji: '🏊', date: '۱۴۰۴/۰۶/۱۸', slot: 'صبح · ۸:۰۰ - ۱۲:۰۰', resident: 'مریم نوری', unit: '۲' },
]

export const REJECTED_RESERVATIONS = [
  { id: 'rr1', area: 'سالن اجتماعات', emoji: '🏛️', date: '۱۴۰۴/۰۵/۱۲', slot: 'شب · ۱۸:۰۰ - ۲۲:۰۰', resident: 'علی حسینی', unit: '۵' },
]

export const POLLS = [
  {
    id: 'p1',
    title: 'نصب دوربین مداربسته در پارکینگ',
    description: 'آیا با نصب ۴ دوربین امنیتی در پارکینگ طبقه منفی موافق هستید؟ هزینه حدودی هر واحد ۸۵ هزار تومان است.',
    creator: 'محمد رضایی · مدیر',
    endDate: '۱۴۰۴/۰۷/۱۰',
    active: true,
    participants: 9,
    options: [
      { id: 'yes', text: 'موافقم', votes: 6 },
      { id: 'no', text: 'مخالفم', votes: 2 },
      { id: 'later', text: 'نیاز به بررسی بیشتر', votes: 1 },
    ],
  },
  {
    id: 'p2',
    title: 'ساعت استفاده از استخر',
    description: 'بهترین بازه زمانی برای استفاده ساکنین از استخر کدام است؟',
    creator: 'محمد رضایی · مدیر',
    endDate: '۱۴۰۴/۰۶/۳۰',
    active: true,
    participants: 7,
    options: [
      { id: 'm', text: 'صبح ۸ تا ۱۲', votes: 2 },
      { id: 'a', text: 'بعدازظهر ۱۴ تا ۱۸', votes: 3 },
      { id: 'n', text: 'شب ۱۸ تا ۲۲', votes: 2 },
    ],
  },
  {
    id: 'p3',
    title: 'رنگ‌آمیزی راه‌پله',
    description: 'رنگ پیشنهادی برای رنگ‌آمیزی راه‌پله و لابی.',
    creator: 'محمد رضایی · مدیر',
    endDate: '۱۴۰۴/۰۴/۱۵',
    active: false,
    participants: 11,
    result: 'کرم روشن',
    options: [
      { id: 'cream', text: 'کرم روشن', votes: 7 },
      { id: 'gray', text: 'خاکستری مدرن', votes: 3 },
      { id: 'white', text: 'سفید ساده', votes: 1 },
    ],
  },
]

export const THREADS = [
  {
    id: 't1',
    title: 'دوربین مداربسته',
    last: 'به نظرم چهار دوربین کافیه اگر زوایاش درست باشه',
    time: '۱۰:۲۴',
    unread: 3,
    avatars: ['ع', 'س', 'م'],
    colors: ['#2D9CDB', '#9B51E0', '#27AE60'],
  },
  {
    id: 't2',
    title: 'تعمیرات ساختمان',
    last: 'قفل درب حیاط امروز عصر درست میشه',
    time: 'دیروز',
    unread: 0,
    avatars: ['م', 'ر'],
    colors: ['#27AE60', '#F2994A'],
  },
  {
    id: 't3',
    title: 'فضای سبز و باغچه',
    last: 'جمعه برای هرس درخت‌ها میان',
    time: 'دوشنبه',
    unread: 0,
    avatars: ['ز', 'ع', 'ن'],
    colors: ['#EB5757', '#2D9CDB', '#F2C94C'],
  },
  {
    id: 't4',
    title: 'پارکینگ',
    last: 'ماشین مهمان واحد ۳ دو شبه اینجاست',
    time: '۱۴۰۴/۰۶/۱۸',
    unread: 1,
    avatars: ['ر', 'ک'],
    colors: ['#F2994A', '#1A7AB5'],
  },
]

export const CHAT_MESSAGES = {
  t1: [
    { id: 1, me: false, name: 'سارا کریمی', text: 'سلام دوستان، نظرسنجی دوربین‌ها رو دیدید؟', time: '۰۹:۱۲' },
    { id: 2, me: false, name: 'محمد رضایی', text: 'بله، تا دهم مهر بازه. لطفاً رأی بدید تا بتونیم سفارش بدیم.', time: '۰۹:۱۸' },
    { id: 3, me: true, name: 'علی حسینی', text: 'من موافقم. پارکینگ شب‌ها خیلی تاریکه.', time: '۰۹:۴۱' },
    { id: 4, me: false, name: 'سارا کریمی', text: 'به نظرم چهار دوربین کافیه اگر زوایاش درست باشه', time: '۱۰:۲۴' },
  ],
  t2: [
    { id: 1, me: false, name: 'محمد رضایی', text: 'قفل درب حیاط امروز عصر درست میشه', time: '۱۶:۰۵' },
    { id: 2, me: true, name: 'علی حسینی', text: 'مرسی مدیر، از دیروز خراب بود.', time: '۱۶:۲۰' },
  ],
  t3: [
    { id: 1, me: false, name: 'زهرا احمدی', text: 'جمعه برای هرس درخت‌ها میان', time: '۱۱:۰۰' },
  ],
  t4: [
    { id: 1, me: false, name: 'رضا محمدی', text: 'ماشین مهمان واحد ۳ دو شبه اینجاست', time: '۲۱:۱۴' },
  ],
}

export const UNITS = [
  { id: 1, unit: '۱', floor: 'همکف', name: 'محمد رضایی', amount: 1515000, status: 'paid', phone: '۰۹۱۲۱۱۱۲۲۳۳' },
  { id: 2, unit: '۲', floor: 'اول', name: 'مریم نوری', amount: 1515000, status: 'paid', phone: '۰۹۱۲۲۲۲۳۳۴۴' },
  { id: 3, unit: '۳', floor: 'اول', name: 'رضا محمدی', amount: 1480000, status: 'paid', phone: '۰۹۳۵۱۱۱۲۲۳۳' },
  { id: 4, unit: '۴', floor: 'دوم', name: 'نیلوفر کاظمی', amount: 1515000, status: 'paid', phone: '۰۹۱۹۳۳۳۴۴۵۵' },
  { id: 5, unit: '۵', floor: 'دوم', name: 'علی حسینی', amount: 1515000, status: 'pending', phone: '۰۹۱۲۳۴۵۶۷۸۹' },
  { id: 6, unit: '۶', floor: 'سوم', name: 'حسین اکبری', amount: 1600000, status: 'paid', phone: '۰۹۱۲۶۶۶۷۷۸۸' },
  { id: 7, unit: '۷', floor: 'سوم', name: 'فاطمه شریفی', amount: 1515000, status: 'paid', phone: '۰۹۳۶۷۷۷۸۸۹۹' },
  { id: 8, unit: '۸', floor: 'چهارم', name: 'سارا کریمی', amount: 1515000, status: 'pending', phone: '۰۹۱۲۸۸۸۹۹۰۰' },
  { id: 9, unit: '۹', floor: 'چهارم', name: 'امیر حسینی', amount: 1450000, status: 'paid', phone: '۰۹۱۲۹۹۹۰۰۱۱' },
  { id: 10, unit: '۱۰', floor: 'پنجم', name: 'لیلا محمودی', amount: 1515000, status: 'overdue', phone: '۰۹۳۵۱۰۱۰۱۰۱' },
  { id: 11, unit: '۱۱', floor: 'پنجم', name: 'کامران یوسفی', amount: 1515000, status: 'paid', phone: '۰۹۱۲۱۱۱۲۱۲۱' },
  { id: 12, unit: '۱۲', floor: 'ششم', name: 'نازنین قاسمی', amount: 1380000, status: 'overdue', phone: '۰۹۱۲۱۲۱۳۱۴۱' },
]

export const COLLECTION_TREND = {
  months: ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور'],
  collected: [14.2, 15.1, 15.8, 16.4, 16.9, 12.8],
  total: [16.8, 17.0, 17.2, 17.4, 17.6, 17.5],
}

export const UTILITY_COST = {
  months: ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور'],
  electricity: [4.1, 4.4, 4.8, 5.2, 5.5, 5.0],
  water: [1.8, 1.9, 2.1, 2.3, 2.2, 2.0],
  gas: [2.6, 2.1, 1.6, 1.3, 1.5, 2.2],
}

export const OWNER_PROPERTIES = [
  { id: 'g', name: 'ساختمان گلستان', units: 12, income: 12800000, pending: 4700000, city: 'تهران' },
  { id: 'n', name: 'ساختمان نور', units: 8, income: 7400000, pending: 1200000, city: 'تهران' },
]

export const AI_CONTEXT = {
  home: {
    greet: 'سلام علی عزیز 👋 قبض شهریور هنوز پرداخت نشده. می‌تونم همین الان برات پرداختش کنم و رسید رو تو گروه ساختمان بذارم.',
    chips: [
      { id: 'pay', label: 'پرداخت قبض', desc: 'یک‌کلیک · ۱,۵۱۵,۰۰۰' },
      { id: 'usage', label: 'تحلیل مصرف', desc: 'برق این ماه ۹٪ کمتر' },
      { id: 'book', label: 'رزرو استخر', desc: 'جمعه شب آزاد است' },
    ],
  },
  bills: {
    greet: 'مصرف برقت نسبت به مرداد ۹٪ کمتر شده ✅ اگر بخوای می‌تونم مقایسه شش‌ماهه رو برات باز کنم یا رسید آخرین پرداخت رو بفرستم.',
    chips: [
      { id: 'compare', label: 'مقایسه مصرف', desc: 'شش ماه اخیر' },
      { id: 'share', label: 'اشتراک رسید', desc: 'در گروه ساختمان' },
      { id: 'installment', label: 'اقساط', desc: 'تقسیم به ۳ قسط' },
    ],
  },
  payment: {
    greet: 'مبلغ ۱,۵۱۵,۰۰۰ تومان برای شهریور ۱۴۰۴ آماده‌ست. بعد از پرداخت می‌تونم رسید رو خودکار تو گروه ساختمان به اشتراک بذارم.',
    chips: [
      { id: 'pay', label: 'پرداخت کن', desc: 'کارت بانکی' },
      { id: 'wallet', label: 'کیف پول', desc: 'موجودی کافی است' },
      { id: 'share', label: 'اشتراک رسید', desc: 'بعد از پرداخت' },
    ],
  },
  reserve: {
    greet: 'استخر جمعه شب ۱۸ تا ۲۲ آزاده. سقف سبز هم فردا صبح خالیه. کدوم رو برات رزرو کنم؟',
    chips: [
      { id: 'pool', label: 'استخر جمعه', desc: '۱۸:۰۰ - ۲۲:۰۰' },
      { id: 'roof', label: 'سقف سبز', desc: 'فردا صبح' },
      { id: 'mine', label: 'رزروهای من', desc: '۱ در انتظار' },
    ],
  },
  polls: {
    greet: 'نظرسنجی دوربین مداربسته هنوز بازه و ۹ نفر رأی دادن. ۶ نفر موافقن. می‌خوای رأی بدی یا نتایج رو تو گروه بذارم؟',
    chips: [
      { id: 'vote', label: 'رأی دادن', desc: 'دوربین پارکینگ' },
      { id: 'share', label: 'اشتراک نتایج', desc: 'در گروه' },
      { id: 'create', label: 'نظرسنجی جدید', desc: 'پیش‌نویس هوشمند' },
    ],
  },
  group: {
    greet: 'تو گروه «دوربین مداربسته» ۳ پیام نخونده داری. بحث داره به نصب ۴ دوربین می‌رسه — می‌خوای خلاصه کنم یا نظرسنجی بسازم؟',
    chips: [
      { id: 'summary', label: 'خلاصه بحث', desc: '۳ پیام جدید' },
      { id: 'poll', label: 'ساخت نظرسنجی', desc: 'از روی گفتگو' },
      { id: 'draft', label: 'پیش‌نویس پیام', desc: 'لحن محترمانه' },
    ],
  },
  reports: {
    greet: 'دو واحد هنوز تسویه نکردن (۱۰ و ۱۲) و دو واحد در انتظارن. وصولی این ماه ۷۳٪ است. پیامک یادآوری بفرستم؟',
    chips: [
      { id: 'sms', label: 'پیامک یادآوری', desc: '۲ واحد معوق' },
      { id: 'excel', label: 'خروجی اکسل', desc: 'قبوض شهریور' },
      { id: 'anomaly', label: 'ناهنجاری‌ها', desc: 'مصرف برق واحد ۶' },
    ],
  },
  manager: {
    greet: 'سلام محمد 👋 ۸ واحد تسویه کردن، ۲ تا در انتظار و ۲ تا معوق هستن. پیامک یادآوری برای واحدهای ۱۰ و ۱۲ بفرستم؟',
    chips: [
      { id: 'sms', label: 'ارسال یادآوری', desc: '۲ واحد معوق' },
      { id: 'bills', label: 'صدور قبض', desc: 'مهر ۱۴۰۴' },
      { id: 'excel', label: 'خروجی اکسل', desc: 'گزارش وصولی' },
    ],
  },
  profile: {
    greet: 'می‌تونم تنظیمات اعلان، راهنمای بخش‌ها یا تغییر نقش به مدیر ساختمان رو برات انجام بدم. چه کمکی لازم داری؟',
    chips: [
      { id: 'role', label: 'تغییر نقش', desc: 'ساکن / مدیر' },
      { id: 'guide', label: 'راهنما', desc: '۳ دقیقه' },
      { id: 'dark', label: 'حالت تاریک', desc: 'فعال/غیرفعال' },
    ],
  },
  default: {
    greet: 'من دستیار هوشمند پادشارژ هستم. قبض، رزرو، نظرسنجی و پیام‌های ساختمان رو برات انجام می‌دم. از کجا شروع کنیم؟',
    chips: [
      { id: 'pay', label: 'پرداخت قبض', desc: 'شهریور ۱۴۰۴' },
      { id: 'book', label: 'رزرو فضا', desc: 'استخر و سقف سبز' },
      { id: 'help', label: 'راهنمایی', desc: 'چه کارهایی بلدم' },
    ],
  },
}

export const SCREEN_CATALOG = [
  { id: 'splash', group: 'شروع', label: 'اسپلش' },
  { id: 'role', group: 'شروع', label: 'انتخاب نقش' },
  { id: 'home', group: 'ساکن', label: 'داشبورد ساکن' },
  { id: 'bills', group: 'ساکن', label: 'لیست قبوض' },
  { id: 'bill', group: 'ساکن', label: 'جزئیات قبض' },
  { id: 'payment', group: 'ساکن', label: 'پرداخت' },
  { id: 'success', group: 'ساکن', label: 'پرداخت موفق' },
  { id: 'usage', group: 'ساکن', label: 'جزئیات مصرف' },
  { id: 'reserve', group: 'ساکن', label: 'رزرو فضاها' },
  { id: 'reserve-detail', group: 'ساکن', label: 'جزئیات رزرو' },
  { id: 'polls', group: 'ساکن', label: 'نظرسنجی‌ها' },
  { id: 'poll', group: 'ساکن', label: 'جزئیات نظرسنجی' },
  { id: 'group', group: 'ساکن', label: 'گروه ساختمان' },
  { id: 'chat', group: 'ساکن', label: 'گفتگو' },
  { id: 'profile', group: 'ساکن', label: 'پروفایل' },
  { id: 'm-home', group: 'مدیر', label: 'داشبورد مدیر' },
  { id: 'unit', group: 'مدیر', label: 'جزئیات واحد' },
  { id: 'generate', group: 'مدیر', label: 'صدور قبض' },
  { id: 'approve', group: 'مدیر', label: 'تأیید رزرو' },
  { id: 'create-poll', group: 'مدیر', label: 'ایجاد نظرسنجی' },
  { id: 'reports', group: 'مدیر', label: 'گزارش‌ها' },
  { id: 'o-home', group: 'مالک', label: 'داشبورد مالک' },
]
