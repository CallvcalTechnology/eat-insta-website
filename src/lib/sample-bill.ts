/**
 * The sample bill drawn on the home page. Its figures are worked out here, the way the app
 * works out a bill (items -> subtotal -> CGST + SGST -> round-off -> total), so they always add up.
 */

export interface BillLine {
  name: string;
  qty: number;
  /** Price of one, in rupees, before tax. */
  rate: number;
}

export interface Bill {
  lines: (BillLine & { amount: number })[];
  subtotal: number;
  cgst: number;
  sgst: number;
  roundOff: number;
  total: number;
}

const paise = (n: number) => Math.round(n * 100) / 100;

/** `gstPercent` is the whole GST rate; it is split equally into CGST and SGST. */
export function workOutBill(lines: BillLine[], gstPercent: number): Bill {
  const priced = lines.map((l) => ({ ...l, amount: paise(l.qty * l.rate) }));
  const subtotal = paise(priced.reduce((sum, l) => sum + l.amount, 0));
  const half = paise((subtotal * gstPercent) / 2 / 100);
  const exact = paise(subtotal + half * 2);
  const total = Math.round(exact);
  return { lines: priced, subtotal, cgst: half, sgst: half, roundOff: paise(total - exact), total };
}

export const SAMPLE_LINES: BillLine[] = [
  { name: 'Masala dosa', qty: 2, rate: 90 },
  { name: 'Paneer tikka', qty: 1, rate: 240 },
  { name: 'Filter coffee', qty: 3, rate: 35 },
];

export const SAMPLE_GST_PERCENT = 5;

export const SAMPLE_BILL = workOutBill(SAMPLE_LINES, SAMPLE_GST_PERCENT);

export const money = (n: number) =>
  n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
