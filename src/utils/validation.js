/**
 * Validates a requested whole-number quantity against stock.
 * Returns { valid: true, quantity } or { valid: false, reason: 'invalid' | 'stock', message }.
 */
export function validateQuantity(rawValue, availableStock) {
  const trimmed = String(rawValue ?? '').trim();
  if (!trimmed) {
    return {
      valid: false,
      reason: 'invalid',
      message: 'Please enter a valid whole quantity (1 or more).',
    };
  }

  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed) || !Number.isInteger(parsed) || parsed <= 0) {
    return {
      valid: false,
      reason: 'invalid',
      message: 'Quantity must be a positive whole number (no 0, negatives, or decimals).',
    };
  }

  if (parsed > availableStock) {
    return {
      valid: false,
      reason: 'stock',
      message:
        availableStock === 0
          ? 'This product is currently out of stock.'
          : `Only ${availableStock} ${availableStock === 1 ? 'unit' : 'units'} available in stock.`,
    };
  }

  return { valid: true, quantity: parsed };
}

/**
 * Formats an EGP currency amount cleanly.
 */
export function formatEGP(amount) {
  return `${Number(amount).toLocaleString('en-US')} EGP`;
}
