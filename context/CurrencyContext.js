// context/CurrencyContext.js
// Global currency state with localStorage persistence

import { createContext, useContext, useState, useCallback, useEffect } from 'react';

export const CURRENCIES = [
  { code: 'USD', symbol: '$',   name: 'US Dollar',       flag: '🇺🇸', rate: 1      },
  { code: 'NGN', symbol: '₦',   name: 'Nigerian Naira',  flag: '🇳🇬', rate: 1650   },
  { code: 'GBP', symbol: '£',   name: 'British Pound',   flag: '🇬🇧', rate: 0.79  },
  { code: 'EUR', symbol: '€',   name: 'Euro',            flag: '🇪🇺', rate: 0.92  },
  { code: 'GHS', symbol: '₵',   name: 'Ghanaian Cedi',   flag: '🇬🇭', rate: 15.2  },
  { code: 'KES', symbol: 'KSh', name: 'Kenyan Shilling', flag: '🇰🇪', rate: 129   },
  { code: 'ZAR', symbol: 'R',   name: 'South African Rand', flag: '🇿🇦', rate: 18.6 },
  { code: 'CAD', symbol: 'C$',  name: 'Canadian Dollar', flag: '🇨🇦', rate: 1.36  },
];

const CurrencyContext = createContext(null);

export function CurrencyProvider({ children }) {
  const [currency, setCurrencyState] = useState(CURRENCIES[0]);

  // Restore from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('ojaland_currency');
      if (saved) {
        const found = CURRENCIES.find((c) => c.code === saved);
        if (found) setCurrencyState(found);
      }
    } catch {}
  }, []);

  const setCurrency = useCallback((c) => {
    setCurrencyState(c);
    try { localStorage.setItem('ojaland_currency', c.code); } catch {}
  }, []);

  // Format a USD price into the selected currency
  const fmt = useCallback(
    (usdPrice) => {
      const value = usdPrice * currency.rate;
      const formatted =
        value >= 1000
          ? value.toLocaleString('en', { maximumFractionDigits: 0 })
          : value.toFixed(2);
      return `${currency.symbol}${formatted}`;
    },
    [currency]
  );

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, fmt, CURRENCIES }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error('useCurrency must be used inside <CurrencyProvider>');
  return ctx;
}
