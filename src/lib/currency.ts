import { currencyConfig, getCurrencyInfo } from "@/config/currency.config";

/**
 * Convert amount from base currency to target currency
 */
export function convertCurrency(
  amount: number,
  fromCurrency: string,
  toCurrency: string,
  exchangeRates: Record<string, number>
): number {
  if (fromCurrency === toCurrency) {
    return amount;
  }

  const baseCurrency = currencyConfig.baseCurrency;

  // Convert to base currency first
  let amountInBase = amount;
  if (fromCurrency !== baseCurrency) {
    const fromRate = exchangeRates[fromCurrency];
    if (!fromRate) throw new Error(`Exchange rate not found for ${fromCurrency}`);
    amountInBase = amount / fromRate;
  }

  // Convert from base to target
  if (toCurrency === baseCurrency) {
    return amountInBase;
  }

  const toRate = exchangeRates[toCurrency];
  if (!toRate) throw new Error(`Exchange rate not found for ${toCurrency}`);
  
  return amountInBase * toRate;
}

/**
 * Format amount in specified currency with proper formatting
 */
export function formatPrice(
  amount: number,
  currencyCode: string = currencyConfig.defaultCurrency,
  options: {
    showSymbol?: boolean;
    compact?: boolean;
  } = {}
): string {
  const { showSymbol = true, compact = false } = options;
  const currency = getCurrencyInfo(currencyCode);

  if (!currency) {
    return `${currencyCode} ${amount.toFixed(2)}`;
  }

  let formattedAmount: string;

  if (compact && amount >= 1000) {
    if (amount >= 10000000) {
      formattedAmount = `${(amount / 10000000).toFixed(2)}Cr`;
    } else if (amount >= 100000) {
      formattedAmount = `${(amount / 100000).toFixed(2)}L`;
    } else if (amount >= 1000) {
      formattedAmount = `${(amount / 1000).toFixed(1)}K`;
    } else {
      formattedAmount = amount.toFixed(currency.decimals);
    }
  } else {
    // Indian number formatting for INR
    if (currencyCode === "INR") {
      formattedAmount = formatIndianNumber(amount, currency.decimals);
    } else {
      formattedAmount = amount.toLocaleString("en-US", {
        minimumFractionDigits: currency.decimals,
        maximumFractionDigits: currency.decimals,
      });
    }
  }

  if (!showSymbol) {
    return formattedAmount;
  }

  return currency.symbolPosition === "before"
    ? `${currency.symbol}${formattedAmount}`
    : `${formattedAmount} ${currency.symbol}`;
}

/**
 * Format number in Indian numbering system (lakhs, crores)
 */
function formatIndianNumber(num: number, decimals: number = 2): string {
  const [integerPart, decimalPart] = num.toFixed(decimals).split(".");
  
  // Handle negative numbers
  const isNegative = integerPart.startsWith("-");
  const absInteger = isNegative ? integerPart.slice(1) : integerPart;
  
  // Indian formatting: last 3 digits, then groups of 2
  let formatted = "";
  const len = absInteger.length;
  
  if (len <= 3) {
    formatted = absInteger;
  } else {
    formatted = absInteger.slice(-3);
    let remaining = absInteger.slice(0, -3);
    
    while (remaining.length > 2) {
      formatted = remaining.slice(-2) + "," + formatted;
      remaining = remaining.slice(0, -2);
    }
    
    if (remaining.length > 0) {
      formatted = remaining + "," + formatted;
    }
  }
  
  const result = decimalPart ? `${formatted}.${decimalPart}` : formatted;
  return isNegative ? `-${result}` : result;
}

/**
 * Parse price string to number
 */
export function parsePrice(priceString: string): number {
  // Remove currency symbols and formatting
  const cleaned = priceString.replace(/[^0-9.-]/g, "");
  return parseFloat(cleaned) || 0;
}

/**
 * Calculate discount percentage
 */
export function calculateDiscountPercentage(
  originalPrice: number,
  salePrice: number
): number {
  if (originalPrice <= 0 || salePrice >= originalPrice) {
    return 0;
  }
  return Math.round(((originalPrice - salePrice) / originalPrice) * 100);
}

/**
 * Calculate price with tax
 */
export function calculatePriceWithTax(
  price: number,
  taxRate: number
): { subtotal: number; tax: number; total: number } {
  const subtotal = price;
  const tax = price * (taxRate / 100);
  const total = subtotal + tax;

  return {
    subtotal: Math.round(subtotal * 100) / 100,
    tax: Math.round(tax * 100) / 100,
    total: Math.round(total * 100) / 100,
  };
}

/**
 * Format price range
 */
export function formatPriceRange(
  minPrice: number,
  maxPrice: number,
  currencyCode: string = currencyConfig.defaultCurrency
): string {
  if (minPrice === maxPrice) {
    return formatPrice(minPrice, currencyCode);
  }
  return `${formatPrice(minPrice, currencyCode)} - ${formatPrice(maxPrice, currencyCode)}`;
}
