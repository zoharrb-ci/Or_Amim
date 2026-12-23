import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  applyStationCompletion,
  applySubStationCompletion,
  applySymbolMissionCompletion,
  applyVirtueCompletion,
  complexityBandToLegacyTier,
  createInitialTelemetry,
  createInitialThreeFaithsState,
  migrateSessionState,
  normalizeComplexityBand,
  shouldDefaultNiqqud,
} from '../game/progression';
import { prophetVoice } from '../audio/prophetVoice';
import { normalizeCefrLevel } from '../i18n/englishCefr';
import {
  LANGUAGE_DIRECTION,
  THREE_FAITHS_STATIONS,
} from '../i18n/translations';
import type {
  AgeTier,
  ComplexityBand,
  EnglishCefrLevel,
  GameSessionState,
  LanguageCode,
  LastTreePosition,
  SessionPhase,
  SpeechSpeed,
  StationId,
  VirtueId,
} from '../types';

const STORAGE_KEY = 'hoshen_hosen_three_faiths_session_v3';

function loadInitialSession(): GameSessionState {
  const fallback = createInitialThreeFaithsState('he', 'explorer');
  if (typeof window === 'undefined') return fallback;
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ??
      window.localStorage.getItem('hoshen_hosen_three_faiths_session_v2') ??
      window.localStorage.getItem('hoshen_hosen_three_faiths_session_v1');
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<GameSessionState>;
    return migrateSessionState(parsed);
  } catch {
    return fallback;
  }
}

export function useThreeFaithsSession() {
  const [session, setSession] = useState<GameSessionState>(loadInitialSession);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const dir = LANGUAGE_DIRECTION[session.language];
    document.documentElement.dir = dir;
    document.documentElement.lang = session.language;
  }, [session.language]);

  useEffect(() => {
    prophetVoice.setSpeechSpeed(session.speechSpeed);
  }, [session.speechSpeed]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    } catch {
      // ignore storage errors
    }
  }, [session]);

  const setLanguage = useCallback((language: LanguageCode) => {
    setSession((prev) => ({
      ...prev,
      language,
      telemetry: {
        ...prev.telemetry,
        languageCounts: {
          ...prev.telemetry.languageCounts,
          [language]: (prev.telemetry.languageCounts[language] ?? 0) + 1,
        },
      },
    }));
  }, []);

  const setAgeTier = useCallback((ageTier: AgeTier) => {
    const complexityBand = normalizeComplexityBand(ageTier);
    setSession((prev) => ({
      ...prev,
      ageTier,
      complexityBand,
      niqqudEnabled: shouldDefaultNiqqud(complexityBand, prev.language)
        ? true
        : prev.niqqudEnabled,
      telemetry: {
        ...prev.telemetry,
        ageTierCounts: {
          ...prev.telemetry.ageTierCounts,
          [ageTier]: (prev.telemetry.ageTierCounts[ageTier] ?? 0) + 1,
        },
      },
    }));
  }, []);

  const setComplexityBand = useCallback((complexityBand: ComplexityBand) => {
    const legacyTier = complexityBandToLegacyTier(complexityBand);
    setSession((prev) => ({
      ...prev,
      complexityBand,
      ageTier: legacyTier,
      niqqudEnabled: shouldDefaultNiqqud(complexityBand, prev.language)
        ? true
        : prev.niqqudEnabled,
      telemetry: {
        ...prev.telemetry,
        ageTierCounts: {
          ...prev.telemetry.ageTierCounts,
          [legacyTier]: (prev.telemetry.ageTierCounts[legacyTier] ?? 0) + 1,
        },
      },
    }));
  }, []);

  const setCefrLevel = useCallback((cefrLevel: EnglishCefrLevel) => {
    setSession((prev) => ({
      ...prev,
      cefrLevel,
    }));
  }, []);

  const setLastTreePosition = useCallback((pos: LastTreePosition | null) => {
    setSession((prev) => {
      if (
        prev.lastTreePosition &&
        pos &&
        prev.lastTreePosition.spaceLabel === pos.spaceLabel &&
        prev.lastTreePosition.branchLabel === pos.branchLabel &&
        prev.lastTreePosition.stepIndex === pos.stepIndex
      ) {
        return prev;
      }
      return { ...prev, lastTreePosition: pos };
    });
  }, []);

  const setPhase = useCallback((phase: SessionPhase) => {
    setSession((prev) => (prev.phase === phase ? prev : { ...prev, phase }));
  }, []);

  const completeStation = useCallback(
    (stationId: StationId, reflectionText?: string) => {
      setSession((prev) =>
        applyStationCompletion(prev, stationId, reflectionText, Date.now()),
      );
    },
    [],
  );

  const completeVirtue = useCallback((virtueId: VirtueId) => {
    setSession((prev) => applyVirtueCompletion(prev, virtueId));
  }, []);

  const completeSubStation = useCallback((subStationId: string) => {
    setSession((prev) => applySubStationCompletion(prev, subStationId));
  }, []);

  const completeSymbolMission = useCallback((missionId: string) => {
    setSession((prev) => applySymbolMissionCompletion(prev, missionId));
  }, []);

  const setRespectQuizPassed = useCallback((passed: boolean) => {
    setSession((prev) =>
      prev.respectQuizPassed === passed ? prev : { ...prev, respectQuizPassed: passed },
    );
  }, []);

  const recordStationDwell = useCallback((stationId: StationId, seconds: number) => {
    const cleanSec = Math.max(1, Math.min(3600, Math.round(seconds)));
    setSession((prev) => ({
      ...prev,
      telemetry: {
        ...prev.telemetry,
        stationDwellSeconds: {
          ...prev.telemetry.stationDwellSeconds,
          [stationId]: [
            ...(prev.telemetry.stationDwellSeconds[stationId] ?? []),
            cleanSec,
          ].slice(-40),
        },
      },
    }));
  }, []);

  const recordRespectEvent = useCallback((kind: 'warn' | 'block') => {
    setSession((prev) => ({
      ...prev,
      phase: 'RESPECT_CHECK',
      telemetry: {
        ...prev.telemetry,
        respectWarnings:
          kind === 'warn'
            ? prev.telemetry.respectWarnings + 1
            : prev.telemetry.respectWarnings,
        respectBlocks:
          kind === 'block'
            ? prev.telemetry.respectBlocks + 1
            : prev.telemetry.respectBlocks,
      },
    }));
  }, []);

  const toggleTourSelection = useCallback((tourId: string) => {
    setSession((prev) => {
      const exists = prev.selectedTourIds.includes(tourId);
      const nextIds = exists
        ? prev.selectedTourIds.filter((id) => id !== tourId)
        : [...prev.selectedTourIds, tourId];
      return {
        ...prev,
        selectedTourIds: nextIds,
        telemetry: {
          ...prev.telemetry,
          selectedTourIds: nextIds,
        },
      };
    });
  }, []);

  const setClosingCircle = useCallback(
    (stoneId: string | null, listeningSentence: string) => {
      setSession((prev) => ({
        ...prev,
        selectedFabricStoneId: stoneId,
        closingListeningSentence: listeningSentence,
      }));
    },
    [],
  );

  const setAnonymousClassShare = useCallback((anonymousClassShare: boolean) => {
    setSession((prev) => ({ ...prev, anonymousClassShare }));
  }, []);

  const setReducedMotion = useCallback((reducedMotion: boolean) => {
    setSession((prev) => ({ ...prev, reducedMotion }));
  }, []);

  const setNiqqudEnabled = useCallback((niqqudEnabled: boolean) => {
    setSession((prev) =>
      prev.niqqudEnabled === niqqudEnabled ? prev : { ...prev, niqqudEnabled },
    );
  }, []);

  const setSpeechSpeed = useCallback((speechSpeed: SpeechSpeed) => {
    prophetVoice.setSpeechSpeed(speechSpeed);
    setSession((prev) =>
      prev.speechSpeed === speechSpeed ? prev : { ...prev, speechSpeed },
    );
  }, []);

  const addJournalEntry = useCallback((stationId: StationId, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setSession((prev) => ({
      ...prev,
      journalEntries: [
        ...prev.journalEntries,
        {
          stationId,
          ageTier: prev.ageTier,
          language: prev.language,
          text: trimmed,
          timestamp: Date.now(),
        },
      ],
    }));
  }, []);

  const deleteJournalEntry = useCallback((timestamp: number) => {
    setSession((prev) => ({
      ...prev,
      journalEntries: prev.journalEntries.filter((e) => e.timestamp !== timestamp),
    }));
  }, []);

  const resetTelemetry = useCallback(() => {
    setSession((prev) => ({
      ...prev,
      telemetry: createInitialTelemetry(prev.language, prev.ageTier),
    }));
  }, []);

  const resetSession = useCallback(() => {
    setSession((prev) => {
      const fresh = createInitialThreeFaithsState(prev.language, prev.ageTier);
      return {
        ...fresh,
        reducedMotion: prev.reducedMotion,
        niqqudEnabled: prev.niqqudEnabled,
        speechSpeed: prev.speechSpeed,
      };
    });
  }, []);

  const direction = LANGUAGE_DIRECTION[session.language];
  const progressRatio = useMemo(
    () =>
      Math.min(1, session.completedStations.length / THREE_FAITHS_STATIONS.length),
    [session.completedStations.length],
  );

  const getLocalized = useCallback(
    (map: Record<LanguageCode, string>) => map[session.language] ?? map.he,
    [session.language],
  );

  const complexityBand: ComplexityBand = normalizeComplexityBand(
    session.complexityBand ?? session.ageTier,
  );
  const cefrLevel: EnglishCefrLevel = normalizeCefrLevel(
    session.cefrLevel,
    session.ageTier,
  );

  return {
    session,
    language: session.language,
    direction,
    ageTier: session.ageTier,
    complexityBand,
    cefrLevel,
    lastTreePosition: session.lastTreePosition ?? null,
    stations: THREE_FAITHS_STATIONS,
    progressRatio,
    integrationGateUnlocked: session.integrationGateUnlocked,
    setLanguage,
    setAgeTier,
    setComplexityBand,
    setCefrLevel,
    setLastTreePosition,
    setPhase,
    completeStation,
    completeVirtue,
    completeSubStation,
    completeSymbolMission,
    setRespectQuizPassed,
    recordStationDwell,
    recordRespectEvent,
    toggleTourSelection,
    setClosingCircle,
    setAnonymousClassShare,
    setReducedMotion,
    setNiqqudEnabled,
    setSpeechSpeed,
    addJournalEntry,
    deleteJournalEntry,
    resetTelemetry,
    resetSession,
    getLocalized,
  };
}
