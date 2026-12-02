export type CartLineValue = {
  price: number;
  quantity: number;
};

export function countCartItems(items: Record<string, number>): number {
  return Object.values(items).reduce((total, quantity) => total + quantity, 0);
}

export function calculateCartSubtotal(lines: CartLineValue[]): number {
  return lines.reduce((total, line) => total + line.price * line.quantity, 0);
}

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString("en-NG")}`;
}