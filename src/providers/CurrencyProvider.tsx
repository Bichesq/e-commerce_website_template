"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { currencyConfig, getCurrencyInfo, type CurrencyInfo } from "@/config/currency.config";

interface ExchangeRates {
  [currencyCode: string]: number;
}

interface CurrencyContextType {
  currentCurrency: CurrencyInfo;
  exchangeRates: ExchangeRates;
  setCurrency: (code: string) => void;
  convertPrice: (amount: number, fromCurrency?: string) => number;
  formatPrice: (amount: number, fromCurrency?: string) => string;
  isLoading: boolean;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

interface CurrencyProviderProps {
  children: React.ReactNode;
  initialCurrency?: string;
  initialRates?: ExchangeRates;
}

export function CurrencyProvider({
  children,
  initialCurrency,
  initialRates = {},
}: CurrencyProviderProps) {
  const [currentCurrency, setCurrentCurrency] = useState<CurrencyInfo>(
    getCurrencyInfo(initialCurrency || currencyConfig.defaultCurrency) ||
      getCurrencyInfo(currencyConfig.defaultCurrency)!
  );
  const [exchangeRates, setExchangeRates] = useState<ExchangeRates>(initialRates);
  const [isLoading, setIsLoading] = useState(false);

  // Load saved currency preference
  useEffect(() => {
    const saved = localStorage.getItem(currencyConfig.storageKey);
    if (saved) {
      const savedCurrency = getCurrencyInfo(saved);
      if (savedCurrency) {
        setCurrentCurrency(savedCurrency);
      }
    }
  }, []);

  // Fetch exchange rates on mount
  useEffect(() => {
    async function fetchRates() {
      try {
        setIsLoading(true);
        const response = await fetch("/api/currencies/rates");
        if (response.ok) {
          const data = await response.json();
          setExchangeRates(data.rates);
        }
      } catch (error) {
        console.error("Failed to fetch exchange rates:", error);
      } finally {
        setIsLoading(false);
      }
    }

    if (Object.keys(initialRates).length === 0) {
      fetchRates();
    }
  }, [initialRates]);

  const setCurrency = useCallback((code: string) => {
    const currency = getCurrencyInfo(code);
    if (currency) {
      setCurrentCurrency(currency);
      localStorage.setItem(currencyConfig.storageKey, code);
    }
  }, []);

  const convertPrice = useCallback(
    (amount: number, fromCurrency: string = currencyConfig.baseCurrency): number => {
      if (fromCurrency === currentCurrency.code) {
        return amount;
      }

      // Convert to base currency first
      let amountInBase = amount;
      if (fromCurrency !== currencyConfig.baseCurrency) {
        const fromRate = exchangeRates[fromCurrency];
        if (fromRate) {
          amountInBase = amount / fromRate;
        }
      }

      // Convert from base to target
      if (currentCurrency.code === currencyConfig.baseCurrency) {
        return Math.round(amountInBase * 100) / 100;
      }

      const toRate = exchangeRates[currentCurrency.code];
      if (toRate) {
        return Math.round(amountInBase * toRate * 100) / 100;
      }

      return Math.round(amountInBase * 100) / 100;
    },
    [currentCurrency, exchangeRates]
  );

  const formatPrice = useCallback(
    (amount: number, fromCurrency: string = currencyConfig.baseCurrency): string => {
      const convertedAmount = convertPrice(amount, fromCurrency);
      
      const formatted = convertedAmount.toLocaleString("en-US", {
        minimumFractionDigits: currentCurrency.decimals,
        maximumFractionDigits: currentCurrency.decimals,
      });

      return currentCurrency.symbolPosition === "before"
        ? `${currentCurrency.symbol}${formatted}`
        : `${formatted} ${currentCurrency.symbol}`;
    },
    [currentCurrency, convertPrice]
  );

  return (
    <CurrencyContext.Provider
      value={{
        currentCurrency,
        exchangeRates,
        setCurrency,
        convertPrice,
        formatPrice,
        isLoading,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return context;
}
