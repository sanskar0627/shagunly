const UPI_ID_PATTERN = /^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z][a-zA-Z0-9]{1,63}$/;

export function isValidUpiId(value: string) {
  return UPI_ID_PATTERN.test(value.trim());
}

export function buildUpiLink(params: {
  upiId: string;
  payeeName: string;
  amountPaise: number;
  note: string;
}) {
  const query = [
    ["pa", params.upiId.trim()],
    ["pn", params.payeeName.slice(0, 40)],
    ["am", (params.amountPaise / 100).toFixed(2)],
    ["cu", "INR"],
    ["tn", params.note.slice(0, 50)],
  ]
    .map(([k, v]) => `${k}=${encodeURIComponent(v)}`)
    .join("&");
  return `upi://pay?${query}`;
}
