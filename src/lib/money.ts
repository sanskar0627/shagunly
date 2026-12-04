export const SHAGUN_AMOUNTS = [101, 501, 1100, 2100, 5100] as const;

export function toPaise(rupees: number) {
  return Math.round(rupees * 100);
}

export function formatINR(paise: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: paise % 100 === 0 ? 0 : 2,
  }).format(paise / 100);
}
