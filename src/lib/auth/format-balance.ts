export function formatFakeBalance(balanceCents: number): string {
  const dollars = balanceCents / 100;

  return `${new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(dollars)} fake`;
}
