import { CurrencyCode } from '../types';

export interface CurrencyConfig {
  code: CurrencyCode;
  label: string;
  symbol: string;
  flag: string;
  rateToCOP: number; // 1 USD = 4000 COP, 1 EUR = 4350 COP, 1 COP = 1
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  COP: {
    code: 'COP',
    label: 'Pesos Colombianos (COP)',
    symbol: '$',
    flag: '🇨🇴',
    rateToCOP: 1
  },
  USD: {
    code: 'USD',
    label: 'Dólares Americanos (USD)',
    symbol: '$',
    flag: '🇺🇸',
    rateToCOP: 4000
  },
  EUR: {
    code: 'EUR',
    label: 'Euros (EUR)',
    symbol: '€',
    flag: '🇪🇺',
    rateToCOP: 4350
  }
};

/**
 * Convert numerical amount between currencies accurately
 */
export function convertAmount(
  amount: number,
  fromCurrency: CurrencyCode = 'COP',
  toCurrency: CurrencyCode = 'COP'
): number {
  if (fromCurrency === toCurrency) return amount;

  // Convert first to base COP
  let amountInCOP = amount;
  if (fromCurrency === 'USD') {
    amountInCOP = amount * 4000;
  } else if (fromCurrency === 'EUR') {
    amountInCOP = amount * 4350;
  }

  // Convert from COP to target currency
  if (toCurrency === 'COP') {
    return Math.round(amountInCOP);
  } else if (toCurrency === 'USD') {
    return Math.round(amountInCOP / 4000);
  } else if (toCurrency === 'EUR') {
    return Math.round(amountInCOP / 4350);
  }

  return amount;
}

/**
 * Format any numerical amount in the selected currency
 * - COP: Uses '$' sign, e.g. "$ 140.000.000 COP" (NEVER euro sign)
 * - USD: Uses '$' sign, e.g. "$ 35,000 USD" (NEVER euro sign)
 * - EUR: Uses '€' sign, e.g. "€ 32.184 EUR"
 */
export function formatCurrency(amount: number, currency: CurrencyCode = 'COP'): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0;

  if (currency === 'COP') {
    return `$ ${Math.round(safeAmount).toLocaleString('es-CO')} COP`;
  } else if (currency === 'USD') {
    return `$ ${Math.round(safeAmount).toLocaleString('en-US')} USD`;
  } else if (currency === 'EUR') {
    return `€ ${Math.round(safeAmount).toLocaleString('es-CO')} EUR`;
  }
  return `$ ${Math.round(safeAmount).toLocaleString()} ${currency}`;
}

/**
 * Compact format for KPI cards, badges and small visual tags
 */
export function formatCurrencyCompact(amount: number, currency: CurrencyCode = 'COP'): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0;

  if (currency === 'COP') {
    if (safeAmount >= 1_000_000) {
      return `$ ${(safeAmount / 1_000_000).toFixed(1)}M COP`;
    }
    if (safeAmount >= 1_000) {
      return `$ ${(safeAmount / 1_000).toFixed(0)}k COP`;
    }
    return `$ ${Math.round(safeAmount).toLocaleString('es-CO')} COP`;
  }

  if (currency === 'USD') {
    if (safeAmount >= 1_000) {
      return `$ ${(safeAmount / 1_000).toFixed(1)}k USD`;
    }
    return `$ ${Math.round(safeAmount).toLocaleString('en-US')} USD`;
  }

  if (currency === 'EUR') {
    if (safeAmount >= 1_000) {
      return `€ ${(safeAmount / 1_000).toFixed(1)}k EUR`;
    }
    return `€ ${Math.round(safeAmount).toLocaleString('es-CO')} EUR`;
  }

  return `$ ${safeAmount.toLocaleString()}`;
}
