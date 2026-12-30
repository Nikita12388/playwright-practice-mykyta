// Returns a card expiration date in the MM/YYYY format, `months` months after today.
// For example, on 29.12.2026 getCardExpirationDate(3) returns "03/2027".
export function getCardExpirationDate(months: number): string {
  const today = new Date();
  // Day 1 avoids month overflow: 30 November + 3 months would otherwise become 2 March, not February.
  const date = new Date(today.getFullYear(), today.getMonth() + months, 1);

  const month = String(date.getMonth() + 1).padStart(2, '0');
  return `${month}/${date.getFullYear()}`;
}
