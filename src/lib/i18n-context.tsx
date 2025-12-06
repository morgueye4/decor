import React, { createContext, useContext, useState, useEffect } from 'react';

type Locale = 'en' | 'fr' | 'ar';

interface I18nContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  messages: Record<string, any>;
  isRTL: boolean;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('fr');
  const [messages, setMessages] = useState<Record<string, any>>({});
  const [isLoading, setIsLoading] = useState(true);

  // Load locale from localStorage on mount
  useEffect(() => {
    const savedLocale = localStorage.getItem('decor-locale') as Locale;
    if (savedLocale && (savedLocale === 'en' || savedLocale === 'fr' || savedLocale === 'ar')) {
      setLocaleState(savedLocale);
    } else {
      // Set default to French if no saved locale
      setLocaleState('fr');
    }
    setIsLoading(false);
  }, []);

  // Load messages when locale changes
  useEffect(() => {
    const loadMessages = async () => {
      try {
        const msgs = await import(`../messages/${locale}.json`);
        setMessages(msgs.default);
      } catch (error) {
        console.error('Failed to load messages:', error);
      }
    };
    loadMessages();
  }, [locale]);

  // Update document direction when locale changes
  useEffect(() => {
    const isRTL = locale === 'ar';
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem('decor-locale', newLocale);
  };

  const isRTL = locale === 'ar';

  if (isLoading) {
    return null; // or a loading spinner
  }

  return (
    <I18nContext.Provider value={{ locale, setLocale, messages, isRTL }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
}

export function useLocale() {
  const { locale } = useI18n();
  return locale;
}

export function useSetLocale() {
  const { setLocale } = useI18n();
  return setLocale;
}

// Translation hook
export function useTranslations(namespace?: string) {
  const { messages } = useI18n();

  return (key: string, params?: Record<string, string>): string => {
    const fullKey = namespace ? `${namespace}.${key}` : key;
    const keys = fullKey.split('.');

    let value: any = messages;
    for (const k of keys) {
      if (value && typeof value === 'object') {
        value = value[k];
      } else {
        return fullKey; // Return key if translation not found
      }
    }

    if (typeof value !== 'string') {
      return fullKey;
    }

    // Replace parameters
    if (params) {
      return Object.entries(params).reduce((str, [paramKey, paramValue]) => {
        return str.replace(`{${paramKey}}`, paramValue);
      }, value);
    }

    return value;
  };
}

// Hook to check if current locale is RTL
export function useIsRTL() {
  const { isRTL } = useI18n();
  return isRTL;
}

