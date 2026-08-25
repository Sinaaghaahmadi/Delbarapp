export const faDigits = (value) =>
  String(value).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d])

export const formatToman = (n) => `${faDigits(Number(n).toLocaleString('en-US'))} تومان`

export const formatNum = (n) => faDigits(Number(n).toLocaleString('en-US'))

export const clamp = (n, min, max) => Math.min(max, Math.max(min, n))

export const PERSIAN_MONTHS = [
  'فروردین',
  'اردیبهشت',
  'خرداد',
  'تیر',
  'مرداد',
  'شهریور',
  'مهر',
  'آبان',
  'آذر',
  'دی',
  'بهمن',
  'اسفند',
]

export const WEEKDAYS = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج']
