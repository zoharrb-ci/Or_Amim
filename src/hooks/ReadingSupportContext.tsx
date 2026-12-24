import React, { createContext, useCallback, useContext, useMemo } from 'react';
import {
  normalizeComplexityBand,
  shouldDefaultNiqqud,
} from '../game/complexity';
import { normalizeCefrLevel } from '../i18n/englishCefr';
import { resolveLocalizedWithCefr } from '../i18n/englishLevelContent';
import { applyNiqqudMode } from '../i18n/hebrewNiqqud';
import type {
  AgeTier,
  ComplexityBand,
  EnglishCefrLevel,
  LanguageCode,
  LocalizedText,
  SpeechSpeed,
} from '../types';

export interface ReadingSupportContextValue {
  language: LanguageCode;
  ageTier: AgeTier;
  complexityBand: ComplexityBand;
  cefrLevel: EnglishCefrLevel;
  isUnder9: boolean;
  isHeJunior: boolean;
  isHeUnder9: boolean;
  niqqudEnabled: boolean;
  speechSpeed: SpeechSpeed;
  readingFocusEnabled: boolean;
  setNiqqudEnabled: (enabled: boolean) => void;
  toggleNiqqud: () => void;
  setSpeechSpeed: (speed: SpeechSpeed) => void;
  setReadingFocusEnabled: (enabled: boolean) => void;
  toggleReadingFocus: () => void;
  setCefrLevel: (level: EnglishCefrLevel) => void;
  formatHebrew: (text: string) => string;
  /** Resolves LocalizedText using active language and CEFR English level (A2-C1). */
  t: (entry: LocalizedText) => string;
}

const DEFAULT_VALUE: ReadingSupportContextValue = {
  language: 'he',
  ageTier: 'explorer',
  complexityBand: '9_14',
  cefrLevel: 'B1',
  isUnder9: false,
  isHeJunior: false,
  isHeUnder9: false,
  niqqudEnabled: false,
  speechSpeed: 'normal',
  readingFocusEnabled: true,
  setNiqqudEnabled: () => {},
  toggleNiqqud: () => {},
  setSpeechSpeed: () => {},
  setReadingFocusEnabled: () => {},
  toggleReadingFocus: () => {},
  setCefrLevel: () => {},
  formatHebrew: (text) => text,
  t: (entry) => entry.he,
};

const ReadingSupportContext = createContext<ReadingSupportContextValue>(DEFAULT_VALUE);

interface ReadingSupportProviderProps {
  language: LanguageCode;
  ageTier: AgeTier;
  complexityBand?: ComplexityBand;
  cefrLevel?: EnglishCefrLevel;
  niqqudEnabled: boolean;
  speechSpeed: SpeechSpeed;
  readingFocusEnabled?: boolean;
  setNiqqudEnabled: (enabled: boolean) => void;
  setSpeechSpeed: (speed: SpeechSpeed) => void;
  setReadingFocusEnabled?: (enabled: boolean) => void;
  setCefrLevel?: (level: EnglishCefrLevel) => void;
  children: React.ReactNode;
}

export function ReadingSupportProvider({
  language,
  ageTier,
  complexityBand: complexityBandProp,
  cefrLevel: cefrLevelProp,
  niqqudEnabled,
  speechSpeed,
  readingFocusEnabled = true,
  setNiqqudEnabled,
  setSpeechSpeed,
  setReadingFocusEnabled: setReadingFocusEnabledProp,
  setCefrLevel: setCefrLevelProp,
  children,
}: ReadingSupportProviderProps) {
  const complexityBand: ComplexityBand = complexityBandProp ?? normalizeComplexityBand(ageTier);
  const cefrLevel: EnglishCefrLevel = normalizeCefrLevel(cefrLevelProp, ageTier);
  const isUnder9 = complexityBand === 'under_9';
  const isHeUnder9 = shouldDefaultNiqqud(complexityBand, language);
  const isHeJunior = isHeUnder9 || (language === 'he' && ageTier === 'junior');

  const toggleNiqqud = useCallback(() => {
    setNiqqudEnabled(!niqqudEnabled);
  }, [niqqudEnabled, setNiqqudEnabled]);

  const setReadingFocusEnabled = useCallback(
    (enabled: boolean) => {
      setReadingFocusEnabledProp?.(enabled);
    },
    [setReadingFocusEnabledProp],
  );

  const toggleReadingFocus = useCallback(() => {
    setReadingFocusEnabledProp?.(!readingFocusEnabled);
  }, [readingFocusEnabled, setReadingFocusEnabledProp]);

  const setCefrLevel = useCallback(
    (level: EnglishCefrLevel) => {
      setCefrLevelProp?.(level);
    },
    [setCefrLevelProp],
  );

  const formatHebrew = useCallback(
    (text: string) => {
      if (!isHeJunior) return text;
      return applyNiqqudMode(text, niqqudEnabled);
    },
    [isHeJunior, niqqudEnabled],
  );

  const t = useCallback(
    (entry: LocalizedText) =>
      resolveLocalizedWithCefr(entry, language, cefrLevel, ageTier),
    [language, cefrLevel, ageTier],
  );

  const value = useMemo<ReadingSupportContextValue>(
    () => ({
      language,
      ageTier,
      complexityBand,
      cefrLevel,
      isUnder9,
      isHeJunior,
      isHeUnder9,
      niqqudEnabled,
      speechSpeed,
      readingFocusEnabled,
      setNiqqudEnabled,
      toggleNiqqud,
      setSpeechSpeed,
      setReadingFocusEnabled,
      toggleReadingFocus,
      setCefrLevel,
      formatHebrew,
      t,
    }),
    [
      language,
      ageTier,
      complexityBand,
      cefrLevel,
      isUnder9,
      isHeJunior,
      isHeUnder9,
      niqqudEnabled,
      speechSpeed,
      readingFocusEnabled,
      setNiqqudEnabled,
      toggleNiqqud,
      setSpeechSpeed,
      setReadingFocusEnabled,
      toggleReadingFocus,
      setCefrLevel,
      formatHebrew,
      t,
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
