import { Compass, Footprints } from 'lucide-react';
import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { PrivacySafeTrafficTracker } from './analytics/trafficTracker';
import type { TrafficSectionId } from './analytics/trafficTypes';
import { prophetVoice } from './audio/prophetVoice';
import {
  isMusicTrackId,
  type MusicTrackId,
  type ShofarCallKind,
} from './audio/musicPatterns';
import { SpatialAudioEngine } from './audio/spatialAudio';
import { BottomDock } from './components/BottomDock';
import { ClassroomUnlockModal } from './components/ClassroomUnlockModal';

const BackOfficeModal = lazy(() =>
  import('./components/backoffice/BackOfficeModal').then((m) => ({
    default: m.BackOfficeModal,
  })),
);
import { ErrorBoundary } from './components/ErrorBoundary';
import { GuideCompanionModal } from './components/GuideCompanionModal';
import { GuidedTourProgressRail } from './components/GuidedTourProgressRail';
import { GuideModal } from './components/GuideModal';
import { HallOfCommunitiesModal } from './components/HallOfCommunitiesModal';
import { HebrewJuniorReadingBar } from './components/HebrewJuniorReadingBar';
import { IntegrationGateModal } from './components/IntegrationGateModal';
import { JournalModal } from './components/JournalModal';
import { LightboxModal } from './components/LightboxModal';
import { OrAmimTitleOverlay } from './components/OrAmimTitleOverlay';
import { PrintableJournal } from './components/PrintableJournal';
import { ProphetComicBubble } from './components/ProphetComicBubble';
import { StationModal } from './components/StationModal';
import { TopBar } from './components/TopBar';
import { UnifiedExplorerModal } from './components/UnifiedExplorerModal';
import { VirtueStationModal } from './components/VirtueStationModal';
import { WelcomeOverlay } from './components/WelcomeOverlay';
import { getBiblicalCharacterById } from './data/biblicalCharacters';
import {
  toCommunityFilter,
  type CommunityFilterValue,
  type ExplorerTab,
  type PlaceId,
  type UniversalIdeaId,
} from './data/contentMatrix';
import type { GuideTab } from './data/guides';
import type { KnowledgeNodeTarget } from './data/knowledgeLinks';
import { VIRTUE_STATIONS } from './data/newContent';
import {
  hashClassroomPin,
  loadClassroomMode,
  saveClassroomMode,
  type ClassroomModeState,
} from './game/classroomMode';
import { getNextThreeFaithsTarget } from './game/progression';
import { pickNextProphetTip } from './game/prophetTips';
import { LiveContentProvider } from './hooks/LiveContentContext';
import { ReadingSupportProvider } from './hooks/ReadingSupportContext';
import { useThreeFaithsSession } from './hooks/useThreeFaithsSession';
import { applyNiqqudMode } from './i18n/hebrewNiqqud';
import { TOKEN_LABELS, UI_TRANSLATIONS } from './i18n/translations';
import { TempleWorldEngine, type NearbyTarget } from './three/TempleWorldEngine';
import type {
  ActiveModal,
  CameraMode,
  CommunityId,
  Gender,
  HistoricalSource,
  LanguageCode,
  LightingMode,
  StationId,
  ThreeFaithsStation,
  VirtueId,
} from './types';

const PREFS_STORAGE_KEY = 'hoshen_hosen_ui_prefs_v1';

interface UiPrefs {
  gender: Gender;
  lightingMode: LightingMode;
  musicTrack: MusicTrackId;
  shofarEnabled: boolean;
}

function loadUiPrefs(): UiPrefs {
  try {
    const raw = localStorage.getItem(PREFS_STORAGE_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      return {
        gender: data.gender === 'male' ? 'male' : 'female',
        lightingMode: (Number.isInteger(data.lightingMode) ? data.lightingMode % 4 : 0) as LightingMode,
        musicTrack: isMusicTrackId(data.musicTrack) ? data.musicTrack : 'shevet_achim',
        shofarEnabled: typeof data.shofarEnabled === 'boolean' ? data.shofarEnabled : true,
      };
    }
  } catch {
    // ignore storage errors
  }
  return { gender: 'female', lightingMode: 0, musicTrack: 'shevet_achim', shofarEnabled: true };
}

const TOAST_COPY = {
  keyCollected: {
    he: (token: string) => `כל הכבוד! נאסף המפתח: ${token}`,
    ar: (token: string) => `أحسنتم! تم جمع المفتاح: ${token}`,
    en: (token: string) => `Well done! Collected key: ${token}`,
  },
  allKeysReady: {
    he: 'שער האחדות המשותף נפתח! ניתן להיכנס למעגל הסגירה ולהנפיק תעודה (או להמשיך לתחנה ה־4).',
    ar: 'فُتحت بوابة الوحدة المشتركة! يمكنكم دخول دائرة الختام وإصدار الشهادة (أو متابعة المحطة الرابعة).',
    en: 'The Shared Unity Gate is now open! Enter the Closing Circle for your certificate (or visit the 4th station).',
  },
  resetDone: {
    he: 'המסע אופס — אפשר להתחיל מחדש!',
    ar: 'تمت إعادة ضبط الرحلة — يمكنكم البدء من جديد!',
    en: 'Journey reset — ready to start anew!',
  },
  cameraReset: {
    he: 'זווית הראייה אופסה',
    ar: 'تمت إعادة زاوية الرؤية',
    en: 'Camera angle reset',
  },
  journalEmpty: {
    he: 'היומן עדיין ריק',
    ar: 'اليومية لا تزال فارغة',
    en: 'The journal is still empty',
  },
  journalCopied: {
    he: 'תוכן היומן הועתק ללוח',
    ar: 'تم نسخ محتوى اليومية',
    en: 'Journal copied to clipboard',
  },
  entryDeleted: {
    he: 'הרשומה נמחקה',
    ar: 'تم حذف التأمل',
    en: 'Reflection deleted',
  },
};

function InnerApp() {
  const initialPrefs = useRef<UiPrefs>(loadUiPrefs());
  const mountRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<TempleWorldEngine | null>(null);
  const audioRef = useRef<SpatialAudioEngine | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const {
    session,
    language,
    direction,
    ageTier,
    complexityBand,
    cefrLevel,
    lastTreePosition,
    stations,
    integrationGateUnlocked,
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
    deleteJournalEntry,
    recordStationDwell,
    recordRespectEvent,
    toggleTourSelection,
    setClosingCircle,
    setAnonymousClassShare,
    setReducedMotion,
    setNiqqudEnabled,
    setSpeechSpeed,
    resetTelemetry,
    resetSession,
  } = useThreeFaithsSession();

  const [started, setStarted] = useState(false);
  const [hasEnteredWorld, setHasEnteredWorld] = useState(false);
  const [introPhase, setIntroPhase] = useState<'flyover' | 'title' | 'welcome'>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'title';
    }
    return 'flyover';
  });
  const [tourProgress, setTourProgress] = useState(0);
  const [gender, setGender] = useState<Gender>(initialPrefs.current.gender);
  const [cameraMode, setCameraMode] = useState<CameraMode>(0);
  const [lightingMode, setLightingMode] = useState<LightingMode>(initialPrefs.current.lightingMode);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.65);
  const [musicTrack, setMusicTrack] = useState<MusicTrackId>(initialPrefs.current.musicTrack);
  const [shofarEnabled, setShofarEnabled] = useState<boolean>(initialPrefs.current.shofarEnabled);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [readingPopoverOpen, setReadingPopoverOpen] = useState(false);
  const [classroomMode, setClassroomMode] = useState<ClassroomModeState>(() =>
    loadClassroomMode(),
  );
  const [classroomModalMode, setClassroomModalMode] = useState<'enable' | 'unlock' | null>(null);

  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [explorerTab, setExplorerTab] = useState<ExplorerTab>('sources');
  const [explorerCommunityFilter, setExplorerCommunityFilter] =
    useState<CommunityFilterValue>('all');
  const [explorerIdeaFilter, setExplorerIdeaFilter] = useState<'all' | UniversalIdeaId>('all');
  const [explorerPlaceFilter, setExplorerPlaceFilter] = useState<'all' | PlaceId>('all');
  const [explorerCharacterId, setExplorerCharacterId] = useState<string | null>(null);
  const [guideTab, setGuideTab] = useState<GuideTab>('student');
  const [guideFocusSection, setGuideFocusSection] = useState<'project_info' | null>(null);
  const [activeStationId, setActiveStationId] = useState<StationId | null>(null);
  const [activeVirtueId, setActiveVirtueId] = useState<VirtueId | null>(null);
  const [hallInitialCommunityId, setHallInitialCommunityId] = useState<CommunityId | null>(null);
  const [hallInitialMainView, setHallInitialMainView] = useState<'circle' | 'timeline' | 'symbols'>('circle');
  const [zoomedSource, setZoomedSource] = useState<HistoricalSource | null>(null);
  const [nearby, setNearby] = useState<NearbyTarget>(null);
  const [contextLost, setContextLost] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [comicTipIndex, setComicTipIndex] = useState<number | null>(null);
  const [readingOfferDismissed, setReadingOfferDismissed] = useState(false);
  const [readingFocusEnabled, setReadingFocusEnabledState] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('or_amim_reading_focus_v1');
      if (saved === 'false') return false;
      if (saved === 'true') return true;
    } catch {
      // ignore storage errors
    }
    return true;
  });
  const comicCycleRef = useRef(0);

  const setReadingFocusEnabled = useCallback((enabled: boolean) => {
    setReadingFocusEnabledState(enabled);
    try {
      localStorage.setItem('or_amim_reading_focus_v1', enabled ? 'true' : 'false');
    } catch {
      // ignore storage errors
    }
  }, []);

  // Re-offer reading support and turn on calm reading focus when entering under-9 / junior mode
  useEffect(() => {
    if (language === 'he' && ageTier === 'junior') {
      setReadingOfferDismissed(false);
    }
    if (complexityBand === 'under_9') {
      setReadingFocusEnabled(true);
    }
  }, [language, ageTier, complexityBand, setReadingFocusEnabled]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3400);
  }, []);

  // Persist avatar, lighting, music track & shofar preferences
  useEffect(() => {
    try {
      const snap: UiPrefs = { gender, lightingMode, musicTrack, shofarEnabled };
      localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(snap));
    } catch {
      // ignore storage errors
    }
  }, [gender, lightingMode, musicTrack, shofarEnabled]);

  const canOpenIntegrationGate =
    integrationGateUnlocked &&
    session.completedStations.length >= 3 &&
    session.collectedTokens.length >= 3 &&
    session.respectCheckPassed;

  // Keep latest state accessible in stable refs for engine callbacks
  const stateRef = useRef({
    language,
    canOpenIntegrationGate,
    completedStations: session.completedStations,
    completedVirtues: session.completedVirtues,
    nearby,
    activeModal,
    started,
    introPhase,
  });
  stateRef.current = {
    language,
    canOpenIntegrationGate,
    completedStations: session.completedStations,
    completedVirtues: session.completedVirtues,
    nearby,
    activeModal,
    started,
    introPhase,
  };

  const tryOpenGate = useCallback(() => {
    const lang: LanguageCode = stateRef.current.language;
    if (!stateRef.current.canOpenIntegrationGate) {
      audioRef.current?.playError();
      showToast(UI_TRANSLATIONS.lockedGateHint[lang]);
      return;
    }
    audioRef.current?.playChime(587.33, 0.35, 0.12);
    setActiveModal('gate');
  }, [showToast]);

  const openExplorer = useCallback(
    (
      tab: ExplorerTab,
      opts?: {
        community?: CommunityFilterValue;
        characterId?: string | null;
        idea?: 'all' | UniversalIdeaId;
        place?: 'all' | PlaceId;
      },
    ) => {
      prophetVoice.stop();
      setComicTipIndex(null);
      setExplorerTab(tab);
      if (opts?.community !== undefined) setExplorerCommunityFilter(opts.community);
      if (opts?.idea !== undefined) setExplorerIdeaFilter(opts.idea);
      if (opts?.place !== undefined) setExplorerPlaceFilter(opts.place);
      if (opts?.characterId !== undefined) setExplorerCharacterId(opts.characterId);
      setActiveModal('explorer');
    },
    [],
  );

  // Initialize Three.js engine & Spatial Audio once
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const audio = new SpatialAudioEngine();
    audio.setTrack(initialPrefs.current.musicTrack);
    audio.setShofarEnabled(initialPrefs.current.shofarEnabled);
    audioRef.current = audio;

    const unsubVoice = prophetVoice.subscribe((vs) => {
      audio.setDuckForVoice(vs.activeId !== null || vs.loadingId !== null);
    });

    let engine: TempleWorldEngine | null = null;
    try {
      engine = new TempleWorldEngine(container, audio, {
        onNearbyChange: (target) => setNearby(target),
        onInteract: (target) => {
          audioRef.current?.unlock();
          audioRef.current?.playChime(523.25, 0.25, 0.1);
          if (target.type === 'three_faiths_station') {
            setActiveStationId(target.stationId);
            setActiveModal('station');
          } else if (target.type === 'hall') {
            setHallInitialCommunityId(target.communityId ?? null);
            setHallInitialMainView(target.initialMainView ?? 'circle');
            setComicTipIndex(null);
            setActiveModal('hall');
          } else if (target.type === 'virtue') {
            setActiveVirtueId(target.virtueId);
            setComicTipIndex(null);
            setActiveModal('virtue');
          } else if (target.type === 'compendium_character') {
            openExplorer('characters', {
              characterId: target.characterId,
              community: 'all',
              idea: 'all',
              place: 'all',
            });
          } else if (target.type === 'prophet') {
            setComicTipIndex(null);
            setActiveModal('guide_companion');
          } else if (target.type === 'gate') {
            tryOpenGate();
          } else if (target.type === 'character') {
            openExplorer('characters', {
              characterId: `bib_${target.characterId}`,
              community: 'all',
              idea: 'all',
              place: 'all',
            });
          } else if (target.type === 'station') {
            const st = stations[target.id];
            if (st) {
              setActiveStationId(st.id);
              setActiveModal('station');
            }
          }
        },
        onArcadeUpdate: () => {
          // Legacy arcade callback preserved for engine compatibility
        },
        onArcadeComplete: () => {
          // Legacy arcade callback preserved for engine compatibility
        },
        onArcadeFail: () => {
          // Legacy arcade callback preserved for engine compatibility
        },
        onContextLost: (lost) => setContextLost(lost),
        onToast: (msg) => showToast(msg),
        onIntroTourProgress: (p) => setTourProgress(p),
        onIntroTourComplete: () => {
          setTourProgress(1);
          setIntroPhase((prev) => (prev === 'flyover' ? 'title' : prev));
        },
      });

      engine.setGender(initialPrefs.current.gender);
      engine.applyLighting(initialPrefs.current.lightingMode);
      engine.setThreeFaithsState(
        stateRef.current.completedStations,
        stateRef.current.canOpenIntegrationGate,
        stateRef.current.language,
        stateRef.current.completedVirtues,
      );
      engineRef.current = engine;
    } catch (err) {
      console.error('Failed to initialize 3D engine:', err);
      setContextLost(true);
      setIntroPhase((prev) => (prev === 'flyover' ? 'title' : prev));
    }

    return () => {
      unsubVoice();
      engine?.dispose();
      engineRef.current = null;
      audio.dispose();
      audioRef.current = null;
    };
  }, [openExplorer, showToast, stations, tryOpenGate]);

  // Sync Three Faiths progression & language labels into the 3D scene
  useEffect(() => {
    engineRef.current?.setThreeFaithsState(
      session.completedStations,
      canOpenIntegrationGate,
      language,
      session.completedVirtues,
    );
  }, [session.completedStations, session.completedVirtues, canOpenIntegrationGate, language]);

  // Sync reducedMotion preference into the 3D engine
  useEffect(() => {
    engineRef.current?.setReducedMotion(session.reducedMotion);
  }, [session.reducedMotion]);

  // Safety timer so the Or Amim title reveal always appears even if rAF is throttled
  useEffect(() => {
    if (started || introPhase !== 'flyover') return;
    if (session.reducedMotion) {
      engineRef.current?.skipIntroTour();
      setIntroPhase('title');
      return;
    }
    const timer = window.setTimeout(() => {
      engineRef.current?.skipIntroTour();
      setIntroPhase((prev) => (prev === 'flyover' ? 'title' : prev));
    }, 11500);
    return () => window.clearTimeout(timer);
  }, [started, introPhase, session.reducedMotion]);

  // Keep structured session phase synchronized with active UI state
  useEffect(() => {
    if (!started) {
      setPhase('WELCOME');
    } else if (activeModal === 'gate' && canOpenIntegrationGate) {
      setPhase('CERTIFICATE_EXPORT');
    } else if (activeModal === 'station') {
      setPhase('STATION_DIALOG');
    } else if (canOpenIntegrationGate) {
      setPhase('INTEGRATION_GATE_READY');
    } else {
      setPhase('EXPLORING_WORLD');
    }
  }, [started, activeModal, canOpenIntegrationGate, setPhase]);

  // Pause movement while modals or zoomed images are open
  useEffect(() => {
    engineRef.current?.setPaused(activeModal !== null || zoomedSource !== null);
  }, [activeModal, zoomedSource]);

  // Privacy-safe anonymous traffic tracker (no IP, no fingerprinting, no student text).
  const trafficTrackerRef = useRef<PrivacySafeTrafficTracker | null>(null);
  useEffect(() => {
    const tracker = new PrivacySafeTrafficTracker({
      language,
      ageTier,
      section: 'welcome',
    });
    if (
      typeof window !== 'undefined' &&
      window.location.hash.toLowerCase() === '#backoffice'
    ) {
      tracker.setContext({ language, ageTier, section: null });
    }
    tracker.start();
    trafficTrackerRef.current = tracker;
    return () => {
      tracker.stop();
      trafficTrackerRef.current = null;
    };
    // Initialize once per page load
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const tracker = trafficTrackerRef.current;
    if (!tracker) return;

    let section: TrafficSectionId | null;
    if (activeModal === 'backoffice' || activeModal === 'admin') {
      // Never log manager editing or dashboard reviews as student traffic.
      section = null;
    } else if (!started) {
      section = 'welcome';
    } else if (activeModal === 'station' && activeStationId) {
      section = `station_${activeStationId}` as TrafficSectionId;
    } else if (activeModal === 'virtue' && activeVirtueId) {
      section = `virtue_${activeVirtueId}` as TrafficSectionId;
    } else if (activeModal === 'hall') {
      section = 'hall';
    } else if (activeModal === 'explorer') {
      section = 'explorer';
    } else if (activeModal === 'journal') {
      section = 'journal';
    } else if (activeModal === 'guide') {
      section = 'guide';
    } else if (activeModal === 'guide_companion') {
      section = 'guide_companion';
    } else if (activeModal === 'gate') {
      section = 'gate';
    } else {
      section = 'world_3d';
    }

    tracker.setContext({ language, ageTier, section });
  }, [started, activeModal, activeStationId, activeVirtueId, language, ageTier]);

  // Mirror play state on <body> for accessibility & verification
  useEffect(() => {
    document.body.dataset.state = started ? 'playing' : 'title';
  }, [started]);

  // Support ?autostart=1 query param for direct entry into the 3D world
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.search.includes('autostart=1')) {
      setStarted(true);
      engineRef.current?.setStarted(true);
    }
  }, []);

  // Support #backoffice URL hash for direct access to the international Back Office CMS
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const syncHash = () => {
      if (window.location.hash.toLowerCase() === '#backoffice') {
        setComicTipIndex(null);
        setActiveModal('backoffice');
      }
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  // Persist Classroom Mode & apply clean enlarged projector scale when active
  useEffect(() => {
    saveClassroomMode(classroomMode);
    if (typeof document !== 'undefined') {
      document.documentElement.style.fontSize =
        classroomMode.enabled && classroomMode.boardScale ? '112.5%' : '';
    }
    return () => {
      if (typeof document !== 'undefined') {
        document.documentElement.style.fontSize = '';
      }
    };
  }, [classroomMode]);

  // Close reading popover whenever a modal opens
  useEffect(() => {
    if (activeModal !== null) {
      setReadingPopoverOpen(false);
    }
  }, [activeModal]);

  const handleOpenBackOffice = useCallback(() => {
    if (classroomMode.enabled) {
      setClassroomModalMode('unlock');
      return;
    }
    prophetVoice.stop();
    setComicTipIndex(null);
    setReadingPopoverOpen(false);
    setActiveModal('backoffice');
  }, [classroomMode.enabled]);

  const handleCloseBackOffice = useCallback(() => {
    setActiveModal(null);
    if (typeof window !== 'undefined' && window.location.hash.toLowerCase() === '#backoffice') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  // Stop voice narration whenever closing modals
  useEffect(() => {
    if (activeModal === null) {
      prophetVoice.stop();
    }
  }, [activeModal]);

  // Periodic Prophet tip bubble (only in Hebrew mode to match source content)
  useEffect(() => {
    if (!started || activeModal !== null || zoomedSource !== null || language !== 'he') {
      return;
    }
    if (comicTipIndex !== null) return;

    const delayMs = comicCycleRef.current === 0 ? 12000 : 60000;
    const timer = window.setTimeout(() => {
      const { index } = pickNextProphetTip(comicCycleRef.current);
      comicCycleRef.current += 1;
      setComicTipIndex(index);
    }, delayMs);

    return () => {
      window.clearTimeout(timer);
    };
  }, [started, activeModal, zoomedSource, comicTipIndex, language]);

  const handleStart = useCallback(() => {
    prophetVoice.stop();
    audioRef.current?.unlock();
    audioRef.current?.playChime(440, 0.45, 0.14);
    setStarted(true);
    setHasEnteredWorld(true);
    engineRef.current?.setStarted(true);
  }, []);

  const handleOpenGuide = useCallback((tab: GuideTab = 'student') => {
    prophetVoice.stop();
    setGuideTab(tab);
    setGuideFocusSection(null);
    setComicTipIndex(null);
    setActiveModal('guide');
  }, []);

  const handleOpenProjectInfo = useCallback(() => {
    prophetVoice.stop();
    setGuideTab('teacher');
    setGuideFocusSection('project_info');
    setComicTipIndex(null);
    setActiveModal('guide');
  }, []);

  const handleReturnToFramingStory = useCallback(() => {
    prophetVoice.stop();
    setActiveModal(null);
    setComicTipIndex(null);
    setStarted(false);
    setHasEnteredWorld(true);
    setIntroPhase('welcome');
    engineRef.current?.setStarted(false);
  }, []);

  const handleSkipIntroTour = useCallback(() => {
    engineRef.current?.skipIntroTour();
    setTourProgress(1);
    setIntroPhase('title');
  }, []);

  const handleReplayIntroTour = useCallback(() => {
    prophetVoice.stop();
    setActiveModal(null);
    setStarted(false);
    setTourProgress(0);
    setIntroPhase('flyover');
    engineRef.current?.startIntroTour();
  }, []);

  const handleReturnToEntrance = useCallback(() => {
    prophetVoice.stop();
    audioRef.current?.unlock();
    audioRef.current?.playChime(523.25, 0.28, 0.11);
    setComicTipIndex(null);
    setStarted(true);
    setHasEnteredWorld(true);
    setActiveModal(null);
    engineRef.current?.setStarted(true);
    engineRef.current?.teleportToThreeFaithsStation('plaza');
    engineRef.current?.resetCameraAngle();
  }, []);

  const handleResetProgress = useCallback(() => {
    prophetVoice.stop();
    resetSession();
    setActiveModal(null);
    setActiveStationId(null);
    setActiveVirtueId(null);
    setHallInitialCommunityId(null);
    setExplorerCharacterId(null);
    setExplorerCommunityFilter('all');
    setExplorerIdeaFilter('all');
    setExplorerPlaceFilter('all');
    setExplorerTab('sources');
    setComicTipIndex(null);
    setHasEnteredWorld(false);
    setStarted(false);
    engineRef.current?.setThreeFaithsState([], false, language, []);
    engineRef.current?.resetToStart();
    engineRef.current?.setStarted(false);
    showToast(TOAST_COPY.resetDone[language]);
  }, [language, resetSession, showToast]);

  const handleGenderChange = (g: Gender) => {
    setGender(g);
    engineRef.current?.setGender(g);
  };

  const handleCycleCamera = useCallback(() => {
    setCameraMode((prev) => {
      const next = ((prev + 1) % 3) as CameraMode;
      engineRef.current?.setCameraMode(next);
      return next;
    });
  }, []);

  const handleCycleLighting = useCallback(() => {
    setLightingMode((prev) => {
      const next = ((prev + 1) % 4) as LightingMode;
      engineRef.current?.applyLighting(next);
      return next;
    });
  }, []);

  const handleToggleMute = () => {
    audioRef.current?.unlock();
    setMuted((m) => {
      const next = !m;
      audioRef.current?.setMuted(next);
      prophetVoice.setMuted(next);
      return next;
    });
  };

  const handleVolumeChange = (v: number) => {
    audioRef.current?.unlock();
    setVolume(v);
    if (v > 0 && muted) {
      setMuted(false);
      audioRef.current?.setMuted(false);
      prophetVoice.setMuted(false);
    }
    audioRef.current?.setVolume(v);
    prophetVoice.setVolume(v);
  };

  const handleSelectMusicTrack = useCallback(
    (trackId: MusicTrackId) => {
      audioRef.current?.unlock();
      if (muted) {
        setMuted(false);
        audioRef.current?.setMuted(false);
        prophetVoice.setMuted(false);
      }
      setMusicTrack(trackId);
      audioRef.current?.setTrack(trackId);
    },
    [muted],
  );

  const handleToggleShofar = useCallback(() => {
    setShofarEnabled((prev) => {
      const next = !prev;
      audioRef.current?.setShofarEnabled(next);
      return next;
    });
  }, []);

  const handleTriggerShofar = useCallback(
    (kind: ShofarCallKind) => {
      if (!shofarEnabled) return;
      audioRef.current?.unlock();
      if (muted) {
        setMuted(false);
        audioRef.current?.setMuted(false);
        prophetVoice.setMuted(false);
      }
      audioRef.current?.playShofarBlast(kind);
    },
    [muted, shofarEnabled],
  );

  const triggerNearby = useCallback(() => {
    const n = stateRef.current.nearby;
    if (!n) return;
    audioRef.current?.unlock();
    if (n.type === 'three_faiths_station') {
      setActiveStationId(n.stationId);
      setActiveModal('station');
    } else if (n.type === 'hall') {
      setHallInitialCommunityId(n.communityId ?? null);
      setHallInitialMainView(n.initialMainView ?? 'circle');
      setComicTipIndex(null);
      setActiveModal('hall');
    } else if (n.type === 'virtue') {
      setActiveVirtueId(n.virtueId);
      setComicTipIndex(null);
      setActiveModal('virtue');
    } else if (n.type === 'compendium_character') {
      openExplorer('characters', {
        characterId: n.characterId,
        community: 'all',
        idea: 'all',
        place: 'all',
      });
    } else if (n.type === 'prophet') {
      setComicTipIndex(null);
      setActiveModal('guide_companion');
    } else if (n.type === 'gate') {
      tryOpenGate();
    } else if (n.type === 'character') {
      openExplorer('characters', {
        characterId: `bib_${n.characterId}`,
        community: 'all',
        idea: 'all',
        place: 'all',
      });
    } else if (n.type === 'station') {
      const st = stations[n.id];
      if (st) {
        setActiveStationId(st.id);
        setActiveModal('station');
      }
    }
  }, [openExplorer, stations, tryOpenGate]);

  const handlePlayMusicCue = useCallback((communityId: CommunityId) => {
    audioRef.current?.unlock();
    audioRef.current?.playCommunityCue(communityId);
  }, []);

  const handleCompleteThreeFaithsStation = useCallback(
    (stationId: StationId, reflectionText?: string) => {
      audioRef.current?.unlock();
      const wasAlreadyCompleted = session.completedStations.includes(stationId);
      const nextCount = wasAlreadyCompleted
        ? session.completedStations.length
        : session.completedStations.length + 1;

      completeStation(stationId, reflectionText);

      const st = stations.find((s) => s.id === stationId);
      if (!wasAlreadyCompleted && nextCount === 3) {
        audioRef.current?.playShofarBlast('tekiah');
        showToast(TOAST_COPY.allKeysReady[language]);
      } else {
        audioRef.current?.playSuccess();
        if (st) {
          showToast(
            TOAST_COPY.keyCollected[language](TOKEN_LABELS[st.unityToken][language]),
          );
        }
      }
    },
    [completeStation, language, session.completedStations, showToast, stations],
  );

  const handleCompleteVirtue = useCallback(
    (virtueId: VirtueId) => {
      audioRef.current?.unlock();
      audioRef.current?.playSuccess();
      completeVirtue(virtueId);
      const virtue = VIRTUE_STATIONS.find((v) => v.id === virtueId);
      if (virtue) {
        showToast(
          `${virtue.ringLabel[language]} — ${
            language === 'ar'
              ? 'أُضيئت الحلقة في القبة!'
              : language === 'en'
                ? 'Dome ring illuminated!'
                : 'הטבעת דולקת בכיפת ההיכל!'
          }`,
        );
      }
    },
    [completeVirtue, language, showToast],
  );

  const handleResetCamera = useCallback(() => {
    engineRef.current?.resetCameraAngle();
    showToast(TOAST_COPY.cameraReset[language]);
  }, [language, showToast]);

  const handleTeleportStation = useCallback(
    (target: ThreeFaithsStation['id'] | 'gate' | 'plaza') => {
      engineRef.current?.teleportToThreeFaithsStation(target);
      setActiveModal(null);
      audioRef.current?.unlock();
      audioRef.current?.playChime(523.25, 0.25, 0.1);
      if (target === 'plaza') {
        setActiveStationId(null);
      } else if (target === 'gate') {
        tryOpenGate();
      } else {
        setActiveStationId(target);
        setActiveModal('station');
      }
    },
    [tryOpenGate],
  );

  const handleTeleportToCharacter = useCallback(
    (characterId: string) => {
      prophetVoice.stop();
      audioRef.current?.unlock();
      audioRef.current?.playChime(523.25, 0.25, 0.1);
      engineRef.current?.teleportToCharacter(characterId);
      setExplorerCharacterId(`bib_${characterId}`);
      setActiveModal(null);
      const ch = getBiblicalCharacterById(characterId);
      if (ch) {
        showToast(ch.name);
      }
    },
    [showToast],
  );

  const handleCopyJournal = () => {
    if (session.journalEntries.length === 0) {
      showToast(TOAST_COPY.journalEmpty[language]);
      return;
    }
    const text = session.journalEntries
      .map((e) => {
        const st = stations.find((s) => s.id === e.stationId);
        return `${st ? st.title[language] : e.stationId} [${e.language.toUpperCase()} · ${
          e.ageTier
        }]\n${e.text}`;
      })
      .join('\n\n');
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard
        .writeText(text)
        .then(() => showToast(TOAST_COPY.journalCopied[language]))
        .catch(() => showToast(TOAST_COPY.journalEmpty[language]));
    }
  };

  const handleDeleteJournalEntry = (timestamp: number) => {
    deleteJournalEntry(timestamp);
    showToast(TOAST_COPY.entryDeleted[language]);
  };

  const handlePrintPDF = () => {
    window.print();
  };

  // Global keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.code === 'Escape') {
        if (zoomedSource) setZoomedSource(null);
        else if (activeModal === 'backoffice') handleCloseBackOffice();
        else if (activeModal) setActiveModal(null);
        return;
      }
      if (!stateRef.current.started) {
        if (
          !stateRef.current.activeModal &&
          (e.code === 'Enter' || e.code === 'Space') &&
          !(e.target instanceof HTMLButtonElement) &&
          !(e.target instanceof HTMLAnchorElement)
        ) {
          e.preventDefault();
          if (stateRef.current.introPhase === 'flyover') {
            handleSkipIntroTour();
          } else {
            handleStart();
          }
        }
        return;
      }
      if (e.code === 'KeyC') handleCycleCamera();
      else if (e.code === 'KeyR') handleResetCamera();
      else if (e.code === 'KeyH') setDockCollapsed((c) => !c);
      else if (e.code === 'KeyG') {
        audioRef.current?.unlock();
        if (stateRef.current.activeModal === 'guide_companion') {
          prophetVoice.stop();
          setActiveModal(null);
        } else if (!stateRef.current.activeModal) {
          audioRef.current?.playChime(523.25, 0.25, 0.1);
          setComicTipIndex(null);
          setActiveModal('guide_companion');
        }
      } else if (e.code === 'KeyE' && !stateRef.current.activeModal) {
        triggerNearby();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModal, handleCloseBackOffice, handleCycleCamera, handleResetCamera, handleSkipIntroTour, handleStart, triggerNearby, zoomedSource]);

  const activeStation =
    activeStationId !== null
      ? stations.find((s) => s.id === activeStationId) ?? null
      : null;

  const activeVirtue =
    activeVirtueId !== null
      ? VIRTUE_STATIONS.find((v) => v.id === activeVirtueId) ?? null
      : null;

  const nextGuidedTarget = getNextThreeFaithsTarget(session.completedStations, language);
  const nextGuidedStationObj =
    nextGuidedTarget.kind === 'station' && nextGuidedTarget.threeFaithsId
      ? stations.find((s) => s.id === nextGuidedTarget.threeFaithsId) ?? null
      : null;
  const nextUnfinishedVirtue =
    VIRTUE_STATIONS.find((v) => !session.completedVirtues.includes(v.id)) ?? null;

  const nextMissionCue = (() => {
    if (nextGuidedStationObj) {
      return {
        label: nextGuidedStationObj.title[language],
        isGate: false,
      };
    }
    if (canOpenIntegrationGate) {
      return {
        label: UI_TRANSLATIONS.openGateShort[language],
        isGate: true,
      };
    }
    if (nextUnfinishedVirtue) {
      return {
        label: nextUnfinishedVirtue.title[language],
        isGate: false,
      };
    }
    return null;
  })();

  const handleGoToNextMission = useCallback(() => {
    prophetVoice.stop();
    if (nextGuidedStationObj) {
      handleTeleportStation(nextGuidedStationObj.id);
      return;
    }
    if (canOpenIntegrationGate) {
      setActiveModal(null);
      tryOpenGate();
      return;
    }
    if (nextUnfinishedVirtue) {
      engineRef.current?.teleportToVirtue(nextUnfinishedVirtue.id);
      setActiveVirtueId(nextUnfinishedVirtue.id);
      setActiveModal('virtue');
      return;
    }
    setActiveModal('guide_companion');
  }, [
    canOpenIntegrationGate,
    handleTeleportStation,
    nextGuidedStationObj,
    nextUnfinishedVirtue,
    tryOpenGate,
  ]);

  const handleNavigateKnowledgeTarget = useCallback(
    (target: KnowledgeNodeTarget) => {
      prophetVoice.stop();
      audioRef.current?.unlock();
      audioRef.current?.playChime(523.25, 0.18, 0.08);
      if (target.kind === 'station') {
        handleTeleportStation(target.stationId);
      } else if (target.kind === 'virtue') {
        engineRef.current?.teleportToVirtue(target.virtueId);
        setActiveVirtueId(target.virtueId);
        setActiveModal('virtue');
      } else if (target.kind === 'hall') {
        setHallInitialCommunityId(
          target.communityId && target.communityId !== 'all' ? target.communityId : null,
        );
        setHallInitialMainView(target.view);
        setComicTipIndex(null);
        setActiveModal('hall');
      } else if (target.kind === 'explorer') {
        openExplorer(target.tab, {
          community: target.community ?? 'all',
          characterId: null,
          idea: 'all',
          place: 'all',
        });
      }
    },
    [handleTeleportStation, openExplorer],
  );

  const isHeJunior = language === 'he' && ageTier === 'junior';
  const guidedStripText = isHeJunior
    ? applyNiqqudMode(nextGuidedTarget.prophetLine, session.niqqudEnabled)
    : nextGuidedTarget.prophetLine;

  return (
    <LiveContentProvider coreLanguage={language} onCoreLanguageChange={setLanguage}>
    <ReadingSupportProvider
      language={language}
      ageTier={ageTier}
      complexityBand={complexityBand}
      cefrLevel={cefrLevel}
      niqqudEnabled={session.niqqudEnabled}
      speechSpeed={session.speechSpeed}
      readingFocusEnabled={readingFocusEnabled}
      setNiqqudEnabled={setNiqqudEnabled}
      setSpeechSpeed={setSpeechSpeed}
      setReadingFocusEnabled={setReadingFocusEnabled}
      setCefrLevel={setCefrLevel}
    >
    <div className="relative w-full h-full overflow-hidden bg-[#0d1421]" dir={direction}>
      {/* Isolated WebGL canvas mount container */}
      <div
        ref={mountRef}
        className="no-print fixed inset-0 w-full h-full z-0"
        aria-label={UI_TRANSLATIONS.appTitle[language]}
      />

      {/* WebGL Context Lost Banner */}
      {contextLost && (
        <div className="no-print fixed inset-0 z-50 bg-[#0d1421]/92 flex items-center justify-center p-6">
          <div className="hud-surface-strong rounded-2xl p-6 max-w-sm text-center space-y-4">
            <h2 className="font-display text-xl font-bold text-amber-300">
              {UI_TRANSLATIONS.appShortTitle[language]}
            </h2>
            <p className="text-xs text-stone-300 leading-relaxed">
              WebGL context is currently unavailable. You can reload or continue exploring all stations via the Navigation Map.
            </p>
            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs cursor-pointer"
              >
                Reload
              </button>
              <button
                type="button"
                onClick={() => setContextLost(false)}
                className="px-4 py-2 rounded-xl border hairline-divider hover:bg-white/10 text-stone-200 font-semibold text-xs cursor-pointer"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Opening Diagonal Bird's-Eye Flyover HUD */}
      {!started && introPhase === 'flyover' && (
        <div
          dir={language === 'en' ? 'ltr' : 'rtl'}
          className="no-print fixed bottom-6 inset-x-0 z-30 flex flex-col items-center gap-2.5 px-4 pointer-events-none"
        >
          <div className="w-full max-w-sm h-1 rounded-full bg-white/18 overflow-hidden shadow">
            <div
              className="h-full bg-gradient-to-r from-amber-300 via-amber-400 to-teal-300 transition-[width] duration-150 ease-linear"
              style={{ width: `${Math.round(tourProgress * 100)}%` }}
            />
          </div>
          <div className="pointer-events-auto flex items-center gap-3">
            <span className="text-xs sm:text-sm font-semibold text-[#f8f3e8]/92 drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)]">
              {language === 'ar'
                ? 'جولة جوية بانورامية · نور الأمم'
                : language === 'en'
                  ? 'Aerial Overview · Light of Nations'
                  : 'סיור מגובה ציפור · אור עמים'}
            </span>
            <button
              type="button"
              onClick={handleSkipIntroTour}
              className="px-3.5 py-1.5 rounded-xl bg-[#0c1526]/82 hover:bg-[#162440] border border-amber-300/45 text-amber-100 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shadow-lg"
            >
              {language === 'ar'
                ? 'تخطي الجولة'
                : language === 'en'
                  ? 'Skip Tour'
                  : 'דלג על הסיור'}
            </button>
          </div>
        </div>
      )}

      {/* Post-Flyover Title Reveal: 3 Faith Emblems + אור עמים (HE/AR/EN) + Language & Age Selector */}
      {!started && introPhase === 'title' && (
        <OrAmimTitleOverlay
          language={language}
          complexityBand={complexityBand}
          onLanguageChange={setLanguage}
          onComplexityBandChange={setComplexityBand}
          onEnter={handleStart}
          onOpenOptions={() => setIntroPhase('welcome')}
          onOpenProjectInfo={handleOpenProjectInfo}
          onReplayTour={handleReplayIntroTour}
          onResetGame={handleResetProgress}
        />
      )}

      {/* Welcome Overlay (Story, Age Tier, Avatar & Quick Links) */}
      {!started && introPhase === 'welcome' && (
        <WelcomeOverlay
          language={language}
          ageTier={ageTier}
          complexityBand={complexityBand}
          gender={gender}
          isReturning={hasEnteredWorld}
          classroomModeEnabled={classroomMode.enabled}
          onLanguageChange={(lang) => {
            if (!classroomMode.enabled) setLanguage(lang);
          }}
          onAgeTierChange={(tier) => {
            if (!classroomMode.enabled) setAgeTier(tier);
          }}
          onComplexityBandChange={(band) => {
            if (!classroomMode.enabled) setComplexityBand(band);
          }}
          onGenderChange={handleGenderChange}
          onOpenGuide={handleOpenGuide}
          onOpenHall={() => {
            setHallInitialCommunityId(null);
            setHallInitialMainView('circle');
            setActiveModal('hall');
          }}
          onOpenCharacters={() => {
            openExplorer('characters', {
              community: 'all',
              characterId: null,
              idea: 'all',
              place: 'all',
            });
          }}
          onResetGame={classroomMode.enabled ? undefined : handleResetProgress}
          onStart={handleStart}
        />
      )}

      {/* Active Game Chrome */}
      {started && (
        <>
          <TopBar
            language={language}
            ageTier={ageTier}
            complexityBand={complexityBand}
            completedStations={session.completedStations}
            collectedTokens={session.collectedTokens}
            integrationGateUnlocked={canOpenIntegrationGate}
            cameraMode={cameraMode}
            popoverOpen={readingPopoverOpen}
            onPopoverOpenChange={setReadingPopoverOpen}
            classroomModeEnabled={classroomMode.enabled}
            onRequestUnlockClassroom={() => setClassroomModalMode('unlock')}
            onCycleCamera={handleCycleCamera}
            onLanguageChange={(lang) => {
              if (!classroomMode.enabled) setLanguage(lang);
            }}
            onAgeTierChange={(tier) => {
              if (!classroomMode.enabled) setAgeTier(tier);
            }}
            onComplexityBandChange={(band) => {
              if (!classroomMode.enabled) setComplexityBand(band);
            }}
            onOpenGate={tryOpenGate}
            onOpenGuide={() => handleOpenGuide('student')}
            onReturnToStart={handleReturnToFramingStory}
            showReadingBarButton={isHeJunior}
            readingBarOpen={!readingOfferDismissed}
            onToggleReadingBar={() => setReadingOfferDismissed((prev) => !prev)}
          />

          {/* Hebrew 7–11 Reading Support Offer Banner (Niqqud + Read-Aloud + 3 Speeds Turtle↔Rabbit) */}
          {isHeJunior && !activeModal && !readingOfferDismissed && (
            <div className="no-print fixed top-[64px] lg:top-[68px] inset-x-0 z-10 flex justify-center px-3 pointer-events-none">
              <div className="pointer-events-auto max-w-3xl w-full">
                <HebrewJuniorReadingBar
                  variant="offer"
                  theme="dark"
                  narrationId="hud_next_guide_line"
                  narrationText={nextGuidedTarget.prophetLine}
                  onDismiss={() => setReadingOfferDismissed(true)}
                  className="bg-[#0c1628]/92 border-amber-300/40"
                />
              </div>
            </div>
          )}

          {/* Persistent Vertical Guided Tour Progress Bar */}
          {!activeModal && (
            <GuidedTourProgressRail
              language={language}
              completedStations={session.completedStations}
              completedVirtues={session.completedVirtues}
              canOpenIntegrationGate={canOpenIntegrationGate}
              onOpenGuidedTour={() => {
                setComicTipIndex(null);
                setActiveModal('guide_companion');
              }}
              onNavigateToStation={(stationId) => {
                engineRef.current?.teleportToThreeFaithsStation(stationId);
              }}
              onNavigateToVirtue={(virtueId) => {
                engineRef.current?.teleportToVirtue(virtueId);
              }}
              onOpenGate={tryOpenGate}
              onOpenExplorer={() => openExplorer('sources')}
              onOpenFullGuide={() => handleOpenGuide('student')}
            />
          )}

          {/* Trilingual Guidance Strip anchored above bottom dock */}
          {!activeModal && (
            <div className="no-print fixed bottom-[86px] sm:bottom-[92px] inset-x-0 z-10 flex justify-center px-3 pointer-events-none">
              <div className="hud-surface pointer-events-auto max-w-2xl w-full rounded-2xl px-3.5 py-2 border border-sky-300/30 flex items-center justify-between gap-2.5 shadow-xl">
                <button
                  type="button"
                  onClick={() => {
                    setComicTipIndex(null);
                    setActiveModal('guide_companion');
                  }}
                  className="flex items-center gap-2 min-w-0 text-start hover:opacity-90 cursor-pointer"
                >
                  <span
                    className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-amber-500/20 border border-amber-300/40 text-amber-200 shrink-0 text-xs font-bold"
                    aria-hidden="true"
                  >
                    ✦
                  </span>
                  <p className="text-xs sm:text-[13px] text-stone-100 truncate leading-snug">
                    {guidedStripText}
                  </p>
                </button>
                <div className="flex items-center gap-1.5 shrink-0">
                  {nextMissionCue && (
                    <button
                      type="button"
                      onClick={handleGoToNextMission}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer shrink-0"
                    >
                      <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        {language === 'ar'
                          ? 'المهمة التالية'
                          : language === 'en'
                            ? 'Next Mission'
                            : 'למשימה הבאה'}
                      </span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setComicTipIndex(null);
                      setActiveModal('guide_companion');
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-500/18 hover:bg-amber-500/32 border border-amber-400/40 text-amber-100 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Footprints className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="hidden sm:inline">
                      {language === 'ar'
                        ? 'مسار الجولة'
                        : language === 'en'
                          ? 'Tour Steps'
                          : 'מסלול הסיור'}
                    </span>
                  </button>
                  {complexityBand !== 'under_9' && (
                    <button
                      type="button"
                      onClick={() => engineRef.current?.followProphet()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer shrink-0"
                    >
                      <Footprints className="w-3.5 h-3.5" aria-hidden="true" />
                      <span className="hidden sm:inline">
                        {UI_TRANSLATIONS.followGuide[language]}
                      </span>
                      <span className="sm:hidden">
                        {UI_TRANSLATIONS.followShort[language]}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Contextual Interact Prompt */}
          {nearby && !activeModal && (
            <div className="no-print fixed bottom-[148px] sm:bottom-[152px] inset-x-0 z-20 flex justify-center px-4 pointer-events-none">
              <button
                type="button"
                onClick={triggerNearby}
                className="pointer-events-auto flex items-center gap-2.5 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm shadow-2xl transition-colors cursor-pointer"
              >
                <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{nearby.label}</span>
                <span className="text-xs font-semibold bg-slate-950/15 px-2 py-0.5 rounded-md">
                  E
                </span>
              </button>
            </div>
          )}

          {/* Collapsible Bottom Control Dock */}
          <BottomDock
            language={language}
            ageTier={ageTier}
            lastTreePosition={lastTreePosition}
            completedStationsCount={session.completedStations.length}
            totalStationsCount={stations.length}
            classroomModeEnabled={classroomMode.enabled}
            collapsed={dockCollapsed}
            onToggleCollapsed={() => setDockCollapsed((c) => !c)}
            cameraMode={cameraMode}
            onCycleCamera={handleCycleCamera}
            onResetCamera={handleResetCamera}
            lightingMode={lightingMode}
            onCycleLighting={handleCycleLighting}
            muted={muted}
            onToggleMute={handleToggleMute}
            volume={volume}
            onVolumeChange={handleVolumeChange}
            selectedMusicTrack={musicTrack}
            onSelectMusicTrack={handleSelectMusicTrack}
            shofarEnabled={shofarEnabled}
            onToggleShofar={handleToggleShofar}
            onTriggerShofar={handleTriggerShofar}
            journalCount={session.journalEntries.length}
            reducedMotion={session.reducedMotion}
            onToggleReducedMotion={() => setReducedMotion(!session.reducedMotion)}
            onOpenHall={() => {
              setHallInitialCommunityId(null);
              setHallInitialMainView('circle');
              setComicTipIndex(null);
              setActiveModal('hall');
            }}
            onOpenGuidedTour={() => {
              setComicTipIndex(null);
              setActiveModal('guide_companion');
            }}
            onOpenBackOffice={classroomMode.enabled ? undefined : handleOpenBackOffice}
            onOpenRiddles={() => openExplorer('map')}
            onOpenCharacters={() => openExplorer('characters', { characterId: null })}
            onOpenDialogue={() => openExplorer('dialogue')}
            onOpenGallery={() => openExplorer('sources')}
            onOpenJournal={() => setActiveModal('journal')}
            onTouchMove={(fwd, turn) => engineRef.current?.setTouchInput(fwd, turn)}
          />

          {/* Prophet Comic Bubble (Explorer Hebrew mode — hidden for 7-11 to reduce clutter) */}
          {comicTipIndex !== null && !activeModal && !zoomedSource && language === 'he' && ageTier !== 'junior' && (
            <ProphetComicBubble
              tip={pickNextProphetTip(comicTipIndex).tip}
              onOpenGallery={() => openExplorer('sources')}
              onDismiss={() => {
                prophetVoice.stop();
                setComicTipIndex(null);
              }}
            />
          )}
        </>
      )}

      {/* Sacred Station Modal */}
      {activeModal === 'station' && activeStation && (
        <StationModal
          station={activeStation}
          language={language}
          ageTier={ageTier}
          complexityBand={complexityBand}
          isCompleted={session.completedStations.includes(activeStation.id)}
          completedStationsCount={session.completedStations.length}
          totalStationsCount={stations.length}
          completedSubStations={session.completedSubStations}
          nextMission={nextMissionCue}
          onCompleteSubStation={completeSubStation}
          onAgeTierChange={setAgeTier}
          onComplexityBandChange={setComplexityBand}
          onTreePositionChange={setLastTreePosition}
          onPlayMusicCue={handlePlayMusicCue}
          onRecordDwell={recordStationDwell}
          onRespectEvent={recordRespectEvent}
          onGoToNextMission={handleGoToNextMission}
          onOpenGuidedTour={() => setActiveModal('guide_companion')}
          onNavigateKnowledgeTarget={handleNavigateKnowledgeTarget}
          onClose={() => setActiveModal(null)}
          onCompleteStation={handleCompleteThreeFaithsStation}
        />
      )}

      {/* Virtue Station Modal (lights concentric rings inside the domed Hall) */}
      {activeModal === 'virtue' && activeVirtue && (
        <VirtueStationModal
          virtue={activeVirtue}
          language={language}
          ageTier={ageTier}
          complexityBand={complexityBand}
          isCompleted={session.completedVirtues.includes(activeVirtue.id)}
          nextMission={nextMissionCue}
          onAgeTierChange={setAgeTier}
          onComplexityBandChange={setComplexityBand}
          onGoToNextMission={handleGoToNextMission}
          onOpenGuidedTour={() => setActiveModal('guide_companion')}
          onNavigateKnowledgeTarget={handleNavigateKnowledgeTarget}
          onComplete={handleCompleteVirtue}
          onClose={() => setActiveModal(null)}
        />
      )}

      {/* Shared Unity Gate & Trilingual Certificate Modal (opens when >=3 stations completed & RespectCheck passed) */}
      <IntegrationGateModal
        isOpen={activeModal === 'gate' && canOpenIntegrationGate}
        session={session}
        stations={stations}
        onMarkRespectQuizPassed={setRespectQuizPassed}
        onUpdateClosingCircle={setClosingCircle}
        onToggleAnonymousShare={setAnonymousClassShare}
        onClose={() => setActiveModal(null)}
        onResetSession={handleResetProgress}
      />

      {/* Hall of Communities — Circle of Living Dialogue */}
      {activeModal === 'hall' && (
        <HallOfCommunitiesModal
          language={language}
          ageTier={ageTier}
          complexityBand={complexityBand}
          selectedTourIds={session.selectedTourIds}
          initialCommunityId={hallInitialCommunityId}
          initialMainView={hallInitialMainView}
          completedSymbolMissions={session.completedSymbolMissions}
          onCompleteSymbolMission={completeSymbolMission}
          onTreePositionChange={setLastTreePosition}
          onToggleTour={toggleTourSelection}
          onPlayMusicCue={handlePlayMusicCue}
          onOpenCompendiumForCommunity={(communityId) => {
            openExplorer('characters', {
              community: toCommunityFilter(communityId),
              characterId: null,
              idea: 'all',
              place: 'all',
            });
          }}
          onOpenEmbodied={() => {
            openExplorer('embodied', {
              community: 'all',
              idea: 'all',
              place: 'all',
            });
          }}
          onClose={() => setActiveModal(null)}
        />
      )}

      {/* International Back Office CMS & Consolidated Metrics */}
      {activeModal === 'backoffice' && (
        <Suspense
          fallback={
            <div className="fixed inset-0 z-50 bg-[#0b111c] flex items-center justify-center text-amber-200 text-sm">
              Loading Back Office...
            </div>
          }
        >
          <BackOfficeModal
            language={language}
            telemetry={session.telemetry}
            selectedTourIds={session.selectedTourIds}
            onResetTelemetry={resetTelemetry}
            onClose={handleCloseBackOffice}
          />
        </Suspense>
      )}

      {activeModal === 'explorer' && (
        <UnifiedExplorerModal
          language={language}
          ageTier={ageTier}
          complexityBand={complexityBand}
          onComplexityBandChange={setComplexityBand}
          activeTab={explorerTab}
          onTabChange={setExplorerTab}
          communityFilter={explorerCommunityFilter}
          onCommunityFilterChange={setExplorerCommunityFilter}
          ideaFilter={explorerIdeaFilter}
          onIdeaFilterChange={setExplorerIdeaFilter}
          placeFilter={explorerPlaceFilter}
          onPlaceFilterChange={setExplorerPlaceFilter}
          initialCharacterId={explorerCharacterId}
          completedStations={session.completedStations}
          completedVirtues={session.completedVirtues}
          completedSubStations={session.completedSubStations}
          completedSymbolMissions={session.completedSymbolMissions}
          collectedTokens={session.collectedTokens}
          integrationGateUnlocked={canOpenIntegrationGate}
          onZoomSource={(s) => setZoomedSource(s)}
          onTeleportToCharacter={handleTeleportToCharacter}
          onTeleportStation={handleTeleportStation}
          onOpenVirtue={(virtueId) => {
            setActiveVirtueId(virtueId);
            setActiveModal('virtue');
          }}
          onOpenHallCommunity={(communityId, mainView) => {
            setHallInitialCommunityId(communityId ?? null);
            setHallInitialMainView(mainView ?? 'circle');
            setActiveModal('hall');
          }}
          onOpenJournal={() => setActiveModal('journal')}
          onPlayMusicCue={handlePlayMusicCue}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'journal' && (
        <JournalModal
          language={language}
          entries={session.journalEntries}
          onDeleteEntry={handleDeleteJournalEntry}
          onCopyAll={handleCopyJournal}
          onPrintPDF={handlePrintPDF}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'guide' && (
        <GuideModal
          language={language}
          initialTab={guideTab}
          focusSection={guideFocusSection}
          inWorld={started || hasEnteredWorld}
          classroomModeEnabled={classroomMode.enabled}
          onRequestToggleClassroomMode={() =>
            setClassroomModalMode(classroomMode.enabled ? 'unlock' : 'enable')
          }
          onReturnToFramingStory={handleReturnToFramingStory}
          onReturnToEntrance={handleReturnToEntrance}
          onResetProgress={handleResetProgress}
          onOpenBackOffice={classroomMode.enabled ? undefined : handleOpenBackOffice}
          onClose={() => {
            setGuideFocusSection(null);
            setActiveModal(null);
          }}
        />
      )}

      {activeModal === 'guide_companion' && (
        <GuideCompanionModal
          language={language}
          completedStations={session.completedStations}
          completedVirtues={session.completedVirtues}
          canOpenIntegrationGate={canOpenIntegrationGate}
          onNavigateToStation={(stationId) => {
            engineRef.current?.teleportToThreeFaithsStation(stationId);
            setActiveModal(null);
          }}
          onNavigateToVirtue={(virtueId) => {
            engineRef.current?.teleportToVirtue(virtueId);
            setActiveModal(null);
          }}
          onOpenHall={() => {
            setHallInitialCommunityId(null);
            setHallInitialMainView('circle');
            setActiveModal('hall');
          }}
          onOpenGate={() => {
            setActiveModal(null);
            tryOpenGate();
          }}
          onOpenMap={() => openExplorer('map')}
          onFollowGuide={() => {
            setActiveModal(null);
            engineRef.current?.followProphet();
          }}
          onOpenFullGuide={() => handleOpenGuide('student')}
          onClose={() => setActiveModal(null)}
        />
      )}

      {zoomedSource && (
        <LightboxModal source={zoomedSource} onClose={() => setZoomedSource(null)} />
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed top-20 left-1/2 -translate-x-1/2 z-50 hud-surface-strong px-5 py-2.5 rounded-xl text-sm font-semibold text-amber-200 shadow-2xl whitespace-nowrap max-w-[92vw] truncate"
        >
          {toast}
        </div>
      )}

      {classroomModalMode && (
        <ClassroomUnlockModal
          mode={classroomModalMode}
          language={language}
          storedPinHash={classroomMode.pinHash}
          defaultBoardScale={classroomMode.boardScale}
          onConfirmEnable={(pin, boardScale) => {
            setClassroomMode({
              enabled: true,
              pinHash: hashClassroomPin(pin),
              lockedLanguage: language,
              lockedBand: complexityBand,
              lockedReadingFocus: readingFocusEnabled,
              boardScale,
              activatedAtIso: new Date().toISOString(),
            });
            setReadingPopoverOpen(false);
            setToast(
              language === 'ar'
                ? 'تم تفعيل وضع الصف'
                : language === 'en'
                  ? 'Classroom Mode enabled'
                  : 'מצב כיתה הופעל וננעל',
            );
          }}
          onConfirmUnlock={() => {
            setClassroomMode((prev) => ({
              ...prev,
              enabled: false,
              pinHash: '',
            }));
            setToast(
              language === 'ar'
                ? 'تم إلغاء قفل وضع الصف'
                : language === 'en'
                  ? 'Classroom Mode unlocked'
                  : 'מצב כיתה שוחרר',
            );
          }}
          onClose={() => setClassroomModalMode(null)}
        />
      )}

      {/* Hidden-on-screen / Visible-on-print Shared Reflection Journal (hidden while certificate modal prints) */}
      <PrintableJournal
        session={session}
        stations={stations}
        hidden={activeModal === 'gate'}
      />
    </div>
    </ReadingSupportProvider>
    </LiveContentProvider>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <InnerApp />
    </ErrorBoundary>
  );
}
