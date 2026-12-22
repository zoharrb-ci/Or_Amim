import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { fetchPublicBackofficeBundle } from '../backoffice/backofficeService';
import { buildLiveContentBundle, type LiveContentBundle } from '../backoffice/contentAdapter';
import type { BackofficeLanguage, PublishedContentItem } from '../backoffice/types';
import { testConnection } from '../firebase';
import type { LanguageCode } from '../types';

interface LiveContentContextValue {
  bundle: LiveContentBundle;
  activeLanguageCode: string;
  setActiveLanguageCode: (code: string) => void;
  enabledAppLanguages: BackofficeLanguage[];
  loading: boolean;
  refreshLiveContent: () => Promise<void>;
}

const LiveContentContext = createContext<LiveContentContextValue | null>(null);

interface LiveContentProviderProps {
  coreLanguage: LanguageCode;
  onCoreLanguageChange: (lang: LanguageCode) => void;
  children: ReactNode;
}

export function LiveContentProvider({
  coreLanguage,
  onCoreLanguageChange,
  children,
}: LiveContentProviderProps) {
  const [cloudLanguages, setCloudLanguages] = useState<BackofficeLanguage[]>([]);
  const [publishedItems, setPublishedItems] = useState<PublishedContentItem[]>([]);
  const [activeLanguageCode, setActiveLanguageCodeState] = useState<string>(coreLanguage);
  const [loading, setLoading] = useState(true);

  const refreshLiveContent = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchPublicBackofficeBundle();
      setCloudLanguages(data.languages);
      setPublishedItems(data.publishedItems);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void testConnection();
    void refreshLiveContent();
  }, [refreshLiveContent]);

  // Keep synced when core language is switched directly via TopBar/Welcome
  useEffect(() => {
    setActiveLanguageCodeState((prev) => {
      if (prev === 'he' || prev === 'ar' || prev === 'en') {
        return coreLanguage;
      }
      return prev;
    });
  }, [coreLanguage]);

  const bundle = useMemo(
    () => buildLiveContentBundle(cloudLanguages, publishedItems, activeLanguageCode),
    [cloudLanguages, publishedItems, activeLanguageCode],
  );

  const enabledAppLanguages = useMemo(
    () => bundle.languages.filter((l) => l.enabledInApp),
    [bundle.languages],
  );

  const setActiveLanguageCode = useCallback(
    (code: string) => {
      const meta = bundle.languages.find((l) => l.code === code);
      setActiveLanguageCodeState(code);
      if (code === 'he' || code === 'ar' || code === 'en') {
        onCoreLanguageChange(code);
      } else if (meta) {
        onCoreLanguageChange(meta.fallbackLang);
      }
    },
    [bundle.languages, onCoreLanguageChange],
  );

  const value = useMemo<LiveContentContextValue>(
    () => ({
      bundle,
      activeLanguageCode,
      setActiveLanguageCode,
      enabledAppLanguages,
      loading,
      refreshLiveContent,
    }),
    [bundle, activeLanguageCode, setActiveLanguageCode, enabledAppLanguages, loading, refreshLiveContent],
  );

  return <LiveContentContext.Provider value={value}>{children}</LiveContentContext.Provider>;
}

export function useLiveContent(): LiveContentContextValue {
  const ctx = useContext(LiveContentContext);
  if (!ctx) {
    throw new Error('useLiveContent must be used inside LiveContentProvider');
  }
  return ctx;
}
