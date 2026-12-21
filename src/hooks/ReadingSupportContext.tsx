import React, { createContext, useCallback, useContext, useMemo } from 'react';
import { applyNiqqudMode } from '../i18n/hebrewNiqqud';
import type { AgeTier, LanguageCode, SpeechSpeed } from '../types';

export interface ReadingSupportContextValue {
  language: LanguageCode;
  ageTier: AgeTier;
  isHeJunior: boolean;
  niqqudEnabled: boolean;
  speechSpeed: SpeechSpeed;
  setNiqqudEnabled: (enabled: boolean) => void;
  toggleNiqqud: () => void;
  setSpeechSpeed: (speed: SpeechSpeed) => void;
  formatHebrew: (text: string) => string;
}

const DEFAULT_VALUE: ReadingSupportContextValue = {
  language: 'he',
  ageTier: 'explorer',
  isHeJunior: false,
  niqqudEnabled: false,
  speechSpeed: 'normal',
  setNiqqudEnabled: () => {},
  toggleNiqqud: () => {},
  setSpeechSpeed: () => {},
  formatHebrew: (text) => text,
};

const ReadingSupportContext = createContext<ReadingSupportContextValue>(DEFAULT_VALUE);

interface ReadingSupportProviderProps {
  language: LanguageCode;
  ageTier: AgeTier;
  niqqudEnabled: boolean;
  speechSpeed: SpeechSpeed;
  setNiqqudEnabled: (enabled: boolean) => void;
  setSpeechSpeed: (speed: SpeechSpeed) => void;
  children: React.ReactNode;
}

export function ReadingSupportProvider({
  language,
  ageTier,
  niqqudEnabled,
  speechSpeed,
  setNiqqudEnabled,
  setSpeechSpeed,
  children,
}: ReadingSupportProviderProps) {
  const isHeJunior = language === 'he' && ageTier === 'junior';

  const toggleNiqqud = useCallback(() => {
    setNiqqudEnabled(!niqqudEnabled);
  }, [niqqudEnabled, setNiqqudEnabled]);

  const formatHebrew = useCallback(
    (text: string) => {
      if (!isHeJunior) return text;
      return applyNiqqudMode(text, niqqudEnabled);
    },
    [isHeJunior, niqqudEnabled],
  );

  const value = useMemo<ReadingSupportContextValue>(
    () => ({
      language,
      ageTier,
      isHeJunior,
      niqqudEnabled,
      speechSpeed,
      setNiqqudEnabled,
      toggleNiqqud,
      setSpeechSpeed,
      formatHebrew,
    }),
    [language, ageTier, isHeJunior, niqqudEnabled, speechSpeed, setNiqqudEnabled, toggleNiqqud, setSpeechSpeed, formatHebrew],
  );

  return (
    <ReadingSupportContext.Provider value={value}>
      {children}
    </ReadingSupportContext.Provider>
  );
}

export function useReadingSupport(): ReadingSupportContextValue {
  return useContext(ReadingSupportContext);
}
