import React, { createContext, useCallback, useContext, useMemo } from 'react';
import {
  normalizeComplexityBand,
  shouldDefaultNiqqud,
} from '../game/complexity';
import { applyNiqqudMode } from '../i18n/hebrewNiqqud';
import type { AgeTier, ComplexityBand, LanguageCode, SpeechSpeed } from '../types';

export interface ReadingSupportContextValue {
  language: LanguageCode;
  ageTier: AgeTier;
  complexityBand: ComplexityBand;
  isHeJunior: boolean;
  isHeUnder9: boolean;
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
  complexityBand: '9_14',
  isHeJunior: false,
  isHeUnder9: false,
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
  complexityBand?: ComplexityBand;
  niqqudEnabled: boolean;
  speechSpeed: SpeechSpeed;
  setNiqqudEnabled: (enabled: boolean) => void;
  setSpeechSpeed: (speed: SpeechSpeed) => void;
  children: React.ReactNode;
}

export function ReadingSupportProvider({
  language,
  ageTier,
  complexityBand: complexityBandProp,
  niqqudEnabled,
  speechSpeed,
  setNiqqudEnabled,
  setSpeechSpeed,
  children,
}: ReadingSupportProviderProps) {
  const complexityBand: ComplexityBand = complexityBandProp ?? normalizeComplexityBand(ageTier);
  const isHeUnder9 = shouldDefaultNiqqud(complexityBand, language);
  const isHeJunior = isHeUnder9 || (language === 'he' && ageTier === 'junior');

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
      complexityBand,
      isHeJunior,
      isHeUnder9,
      niqqudEnabled,
      speechSpeed,
      setNiqqudEnabled,
      toggleNiqqud,
      setSpeechSpeed,
      formatHebrew,
    }),
    [
      language,
      ageTier,
      complexityBand,
      isHeJunior,
      isHeUnder9,
      niqqudEnabled,
      speechSpeed,
      setNiqqudEnabled,
      toggleNiqqud,
      setSpeechSpeed,
      formatHebrew,
    ],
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
