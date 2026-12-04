const DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

/** Latin digits → Persian digits (for list indices and figures). */
export const toFa = (value: number | string) =>
  String(value).replace(/\d/g, (digit) => DIGITS[Number(digit)] ?? digit);
