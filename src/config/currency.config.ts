/**
 * Currency configuration for multi-currency support.
 */

export interface CurrencyInfo {
  code: string;
  symbol: string;
  name: string;
  decimals: number;
  symbolPosition: "before" | "after";
  thousandsSeparator: string;
  decimalSeparator: string;
}

export const currencyConfig = {
  /**
   * Base currency - all prices stored in this currency
   */
  baseCurrency: "INR",

  /**
   * Default display currency for new visitors
   */
  defaultCurrency: "INR",

  /**
   * Supported currencies with formatting options
   */
  supportedCurrencies: [
    {
      code: "INR",
      symbol: "₹",
      name: "Indian Rupee",
      decimals: 2,
      symbolPosition: "before",
      thousandsSeparator: ",",
      decimalSeparator: ".",
    },
    {
      code: "USD",
      symbol: "$",
      name: "US Dollar",
      decimals: 2,
      symbolPosition: "before",
      thousandsSeparator: ",",
      decimalSeparator: ".",
    },
    {
      code: "EUR",
      symbol: "€",
      name: "Euro",
      decimals: 2,
      symbolPosition: "before",
      thousandsSeparator: ".",
      decimalSeparator: ",",
    },
    {
      code: "GBP",
      symbol: "£",
      name: "British Pound",
      decimals: 2,
      symbolPosition: "before",
      thousandsSeparator: ",",
      decimalSeparator: ".",
    },
    {
      code: "AED",
      symbol: "د.إ",
      name: "UAE Dirham",
      decimals: 2,
      symbolPosition: "after",
      thousandsSeparator: ",",
      decimalSeparator: ".",
    },
    {
      code: "SAR",
      symbol: "﷼",
      name: "Saudi Riyal",
      decimals: 2,
      symbolPosition: "after",
      thousandsSeparator: ",",
      decimalSeparator: ".",
    },
    {
      code: "SGD",
      symbol: "S$",
      name: "Singapore Dollar",
      decimals: 2,
      symbolPosition: "before",
      thousandsSeparator: ",",
      decimalSeparator: ".",
    },
  ] as CurrencyInfo[],

  /**
   * Cookie/localStorage key for user's selected currency
   */
  storageKey: "preferred_currency",

  /**
   * How often to refresh exchange rates (in milliseconds)
   * Default: 24 hours
   */
  refreshInterval: 24 * 60 * 60 * 1000,
} as const;

/**
 * Get currency info by code
 */
export function getCurrencyInfo(code: string): CurrencyInfo | undefined {
  return currencyConfig.supportedCurrencies.find((c) => c.code === code);
}

/**
 * Format amount in specified currency
 */
export function formatCurrency(
  amount: number,
  currencyCode: string = currencyConfig.defaultCurrency
): string {
  const currency = getCurrencyInfo(currencyCode);
  
  if (!currency) {
    return `${currencyCode} ${amount.toFixed(2)}`;
  }

  const formatted = amount.toLocaleString("en-US", {
    minimumFractionDigits: currency.decimals,
    maximumFractionDigits: currency.decimals,
  });

  return currency.symbolPosition === "before"
    ? `${currency.symbol}${formatted}`
    : `${formatted} ${currency.symbol}`;
}

export type CurrencyConfig = typeof currencyConfig;
