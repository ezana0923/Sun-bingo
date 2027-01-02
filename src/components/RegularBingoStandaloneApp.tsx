import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  Home,
  Gamepad2,
  Wallet,
  User,
  Shield,
  Sliders,
  Sun,
  Moon,
  Plus,
  Columns2,
  Columns3,
  Trophy,
  AlertTriangle,
  CheckCircle2,
  BellRing,
  RotateCcw,
  History,
  Trash2,
  CheckSquare,
  Square,
  ArrowUpDown,
  Zap,
  Play,
  ChevronUp,
  ChevronDown,
  Phone,
  ArrowLeft,
} from 'lucide-react';
import { applyTelegramSwipeLock, scrollAppToTop } from '../utils/telegramViewport';
import { EziBingoLogo } from './EziBingoLogo';
import { RulesAndPatternsModal } from './RulesAndPatternsModal';
import { GameSettingsModal } from './GameSettingsModal';
import { WinnerCartelaInspectorModal } from './WinnerCartelaInspectorModal';
import { BlockedCartelaInspectorModal } from './BlockedCartelaInspectorModal';
import { GameHistoryModal } from './GameHistoryModal';
import { MasterBoard75 } from './MasterBoard75';
import { CartelaCardView } from './CartelaCardView';
import { CartelaSelectorModal } from './CartelaSelectorModal';
import { FastCartela500GridPicker, OtherPlayerLockedCartela } from './FastCartela500GridPicker';
import { WalletView } from './WalletView';
import { ProfileAndSettingsView } from './ProfileAndSettingsView';
import { AdminPanelView } from './AdminPanelView';
import { FreeGameScheduleView } from './FreeGameScheduleView';
import { LeaderboardView } from './LeaderboardView';
import { GameHistoryView } from './GameHistoryView';
import { OfflineIndicator } from './OfflineIndicator';
import { PWAInstallButton } from './PWAInstallButton';
import { PlayerAuthScreen } from './PlayerAuthScreen';
import { ProvablyFairModal } from './ProvablyFairModal';
import { CartelaBonusBanner } from './CartelaBonusBanner';
import { calculateCartelaBonus, getCartelaBonusCount } from '../utils/cartelaBonus';
import { generateProvablyFairRound } from '../utils/provablyFair';
import {
  buildApiUrl,
  clearAdminSession,
  clearSignedAccountToken,
  dispatchServerRoomAction,
  getAdminAuthHeaders,
  getAdminSession,
  getDeviceClientId,
  getOrCreateDevicePlayerIdentity,
  getPlayerAuthHeaders,
  getSignedAccountToken,
  hasDeviceRegisteredPhone,
  normalizePhoneKey,
  saveDevicePlayerIdentity,
  saveSignedAccountToken,
  ServerLockedCartelaItem,
  ServerRoomStatePayload,
  subscribeRealtimeRoomSync,
} from '../utils/realtimeRoomClient';
import { BINGO_PATTERNS, getRuleTitleByLang, getRuleDescByLang } from '../data/bingoPatterns';
import {
  generateCartelaById,
  getCartelaSortMetrics,
  getLetterForBall,
  formatWinnerPhone,
  verifyCartelaBingo,
  getShapeBadge,
  getPatternCodeBadge,
  getActiveSortBadgeLabel,
  getRuleShortCode,
  countCompletedSquares,
  countCompletedRectangles,
  countCompletedCrosses,
  countCompletedTShapes,
  getMarkedMatrix,
} from '../utils/bingoEngine';
import { soundFX } from '../utils/soundAndVoice';
import { PAYMENT_ACCOUNTS, TRANSLATIONS } from '../utils/translations';
import {
  AppAccentColor,
  BankPaymentAccount,
  CallSpeed,
  CartelaCard,
  CartelaSortMode,
  DaubColor,
  GameHistoryRecord,
  HeroBannerAd,
  Language,
  NotificationPreference,
  TransactionRecord,
  UnregisteredWhenStartedMode,
  UserAccount,
  VerificationFailureInfo,
  WinnerAnnouncement,
} from '../types/bingo';

interface RegularBingoStandaloneAppProps {
  onSwitchToFastApp?: () => void;
  onBackToLobby?: () => void;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  sharedUsers: UserAccount[];
  onUpdateSharedUsers: React.Dispatch<React.SetStateAction<UserAccount[]>>;
  sharedTransactions: TransactionRecord[];
  onUpdateSharedTransactions: React.Dispatch<React.SetStateAction<TransactionRecord[]>>;
  isAdminAuthenticated?: boolean;
  onToggleAdminAuthenticated?: (val: boolean) => void;
  openSettingsTrigger?: number;
  isDark?: boolean;
  onToggleTheme?: () => void;
  onLogout?: () => void;
  onOpenAdminPortal?: () => void;
  bankAccounts?: BankPaymentAccount[];
  onAddBankAccount?: (bank: BankPaymentAccount) => void;
  onUpdateBankAccount?: (bank: BankPaymentAccount) => void;
  onRemoveBankAccount?: (id: string) => void;
  heroBanners?: HeroBannerAd[];
  homeAdsEnabled?: boolean;
  onAddHeroBanner?: (banner: Omit<HeroBannerAd, 'id'>) => void;
  onUpdateHeroBanner?: (banner: HeroBannerAd) => void;
  onRemoveHeroBanner?: (id: string) => void;
}

export const RegularBingoStandaloneApp: React.FC<RegularBingoStandaloneAppProps> = ({
  onSwitchToFastApp,
  onBackToLobby,
  language,
  onChangeLanguage,
  sharedUsers,
  onUpdateSharedUsers,
  sharedTransactions,
  onUpdateSharedTransactions,
  isAdminAuthenticated: externalIsAdminAuthenticated,
  onToggleAdminAuthenticated,
  openSettingsTrigger,
  isDark: externalIsDark,
  onToggleTheme: externalOnToggleTheme,
  onLogout,
  onOpenAdminPortal,
  bankAccounts: externalBankAccounts,
  onAddBankAccount: externalOnAddBankAccount,
  onUpdateBankAccount: externalOnUpdateBankAccount,
  onRemoveBankAccount: externalOnRemoveBankAccount,
  heroBanners: externalHeroBanners,
  homeAdsEnabled: externalHomeAdsEnabled,
  onAddHeroBanner: externalOnAddHeroBanner,
  onUpdateHeroBanner: externalOnUpdateHeroBanner,
  onRemoveHeroBanner: externalOnRemoveHeroBanner,
}) => {
  const [activeTab, setActiveTab] = useState<
    'home' | 'play' | 'history' | 'leaderboard' | 'wallet' | 'profile' | 'admin'
  >(() => {
    if (typeof window !== 'undefined') {
      const p = new URLSearchParams(window.location.search);
      const t = p.get('tab');
      if (t === 'history') return 'history';
      if (t === 'wallet') return 'wallet';
      if (t === 'leaderboard') return 'leaderboard';
      if (t === 'profile') return 'profile';
    }
    return 'play';
  });
  const [internalIsDark, setInternalIsDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const s = localStorage.getItem('ezi_pref_dark');
      if (s !== null) return s === 'true';
    }
    return true;
  });
  const isDark = externalIsDark !== undefined ? externalIsDark : internalIsDark;
  const setIsDark = (val: boolean | ((prev: boolean) => boolean)) => {
    if (externalOnToggleTheme) {
      externalOnToggleTheme();
    } else {
      setInternalIsDark(val);
      try {
        const next = typeof val === 'function' ? val(isDark) : val;
        localStorage.setItem('ezi_pref_dark', String(next));
      } catch {}
    }
  };
  const [daubColor, setDaubColor] = useState<DaubColor>('green');
  const [accentColor, setAccentColor] = useState<AppAccentColor>('emerald');
  const [unregisteredWhenStartedMode, setUnregisteredWhenStartedMode] =
    useState<UnregisteredWhenStartedMode>('hide');
  const [autoDaub, setAutoDaub] = useState<boolean>(false);
  const [gridColumns, setGridColumns] = useState<2 | 3>(2);
  const [notificationPref, setNotificationPref] = useState<NotificationPreference>('always');
  const [sortMode, setSortMode] = useState<CartelaSortMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('ezi_pref_regular_sort_mode');
      if (saved === 'auto_by_rule' || saved === 'default') return saved;
    }
    return 'auto_by_rule';
  });
  const [adminRoomMessage, setAdminRoomMessage] = useState<string>('');
  const [adminRoomMessageAt, setAdminRoomMessageAt] = useState<string>('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('ezi_pref_regular_sort_mode', sortMode);
    }
  }, [sortMode]);

  useEffect(() => {
    applyTelegramSwipeLock();
    scrollAppToTop();
  }, [activeTab]);
  const [registrationMinutes, setRegistrationMinutes] = useState<number | null>(null);
  const [isPatternExplicitlySelected, setIsPatternExplicitlySelected] = useState<boolean>(true);

  const [isAdminAuthenticatedLocal, setIsAdminAuthenticatedLocal] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.removeItem('ezi_admin_authenticated_v2');
        sessionStorage.removeItem('ezi_admin_session_v3');
      } catch {}
    }
    return Boolean(getAdminSession()?.adminToken);
  });

  const isAdminAuthenticated =
    externalIsAdminAuthenticated !== undefined
      ? externalIsAdminAuthenticated
      : isAdminAuthenticatedLocal;

  const setIsAdminAuthenticated = (val: boolean | ((prev: boolean) => boolean)) => {
    const nextVal = typeof val === 'function' ? val(isAdminAuthenticated) : val;
    setIsAdminAuthenticatedLocal(nextVal);
    if (onToggleAdminAuthenticated) {
      onToggleAdminAuthenticated(nextVal);
    }
    if (!nextVal) {
      clearAdminSession();
    }
    try {
      localStorage.removeItem('ezi_admin_authenticated_v2');
      sessionStorage.removeItem('ezi_admin_session_v3');
    } catch {
      // ignore
    }
  };

  // Require PIN modal instead of auto-authenticating via URL hash or Ctrl+Shift+A
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        if (onOpenAdminPortal) {
          onOpenAdminPortal();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onOpenAdminPortal]);

  // Modals
  const [isRulesModalOpen, setIsRulesModalOpen] = useState<boolean>(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState<boolean>(false);
  useEffect(() => {
    applyTelegramSwipeLock();
    scrollAppToTop();
  }, [isSettingsModalOpen]);
  const [isSelectorModalOpen, setIsSelectorModalOpen] = useState<boolean>(false);

  const lastSettingsTriggerRef = useRef(openSettingsTrigger || 0);
  useEffect(() => {
    if (
      openSettingsTrigger &&
      openSettingsTrigger > 0 &&
      openSettingsTrigger !== lastSettingsTriggerRef.current
    ) {
      lastSettingsTriggerRef.current = openSettingsTrigger;
      setIsSettingsModalOpen(true);
    }
  }, [openSettingsTrigger]);
  const [isProvablyFairModalOpen, setIsProvablyFairModalOpen] = useState<boolean>(false);
  const [inspectedWinner, setInspectedWinner] = useState<WinnerAnnouncement | null>(null);
  const [inspectedBlockedId, setInspectedBlockedId] = useState<number | null>(null);
  const [customPrizeAmount, setCustomPrizeAmount] = useState<number | null>(null);
  const [showFullCartelasSection, setShowFullCartelasSection] = useState<boolean>(true);

  const users = sharedUsers;
  const setUsers = onUpdateSharedUsers;
  const transactions = sharedTransactions;
  const setTransactions = onUpdateSharedTransactions;
  const currentUser = users[0];

  // Regular 27-Rule Bingo State: Persisted so language changes never reset or alter rules!
  const [activePatternId, setActivePatternId] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('sun_regular_active_pattern_id');
      if (saved) {
        const parsed = parseInt(saved, 10);
        if (!isNaN(parsed) && parsed >= 1 && parsed <= 38) return parsed;
      }
    }
    return 1;
  });

  const [activePatternCode, setActivePatternCode] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('sun_active_pattern_code');
      if (saved && saved.trim()) return saved.trim();
    }
    return 'HH';
  });

  const updateActivePatternId = useCallback((id: number) => {
    setActivePatternId(id);
    try {
      localStorage.setItem('sun_regular_active_pattern_id', String(id));
    } catch {}
  }, []);
  const [stakeAmount, setStakeAmount] = useState<number>(10);
  const [gameMatchId, setGameMatchId] = useState<number>(() =>
    Math.floor(100000 + Math.random() * 900000)
  );
  const [calledBalls, setCalledBalls] = useState<number[]>([]);
  const [activeBall, setActiveBall] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [callSpeedSec, setCallSpeedSec] = useState<CallSpeed>(3);
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(() => soundFX.isVoiceEnabled());
  const [sfxEnabled, setSfxEnabled] = useState<boolean>(() => soundFX.isSfxEnabled());
  const [voiceGender, setVoiceGender] = useState<'female' | 'male'>(() => soundFX.getVoiceGender());
  const [vibrationEnabled, setVibrationEnabled] = useState<boolean>(() => soundFX.isVibrationEnabled());

  useEffect(() => {
    soundFX.setVoiceEnabled(voiceEnabled);
  }, [voiceEnabled]);

  useEffect(() => {
    soundFX.setSfxEnabled(sfxEnabled);
  }, [sfxEnabled]);

  const handleToggleVoiceGender = (gender: 'female' | 'male') => {
    setVoiceGender(gender);
    soundFX.setVoiceGender(gender);
  };

  const handleToggleVibration = () => {
    const next = !vibrationEnabled;
    setVibrationEnabled(next);
    soundFX.setVibrationEnabled(next);
    if (next) soundFX.vibrate(200);
  };
  const [isServerRealtimeConnected, setIsServerRealtimeConnected] = useState<boolean>(false);
  const [preGameCountdown, setPreGameCountdown] = useState<number | null>(null);
  const [winnerDisplayCountdown, setWinnerDisplayCountdown] = useState<number | null>(null);
  const [postGameResetCountdown, setPostGameResetCountdown] = useState<number | null>(null);

  const [cartelas, setCartelas] = useState<CartelaCard[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('ezi_regular_cartelas_v3');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed.map((item: { id: number; isRegistered?: boolean; isBonus?: boolean; isBlocked?: boolean; manualMarks?: boolean[][] }) => {
              const fullCard = generateCartelaById(item.id);
              return {
                ...fullCard,
                isRegistered: Boolean(item.isRegistered),
                isBonus: Boolean(item.isBonus),
                isBlocked: Boolean(item.isBlocked),
                manualMarks: Array.isArray(item.manualMarks)
                  ? item.manualMarks
                  : fullCard.manualMarks,
              };
            });
          }
        }
      } catch {
        // ignore
      }
    }
    return [
      { ...generateCartelaById(7), isRegistered: false },
      { ...generateCartelaById(21), isRegistered: false },
      { ...generateCartelaById(84), isRegistered: false },
      { ...generateCartelaById(142), isRegistered: false },
    ];
  });

  // Save cartelas to localStorage so registered cartela is never erased when leaving and returning!
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const toSave = cartelas.map((c) => ({
        id: c.id,
        isRegistered: c.isRegistered,
        isBonus: c.isBonus,
        isBlocked: c.isBlocked,
        manualMarks: c.manualMarks,
      }));
      localStorage.setItem('ezi_regular_cartelas_v3', JSON.stringify(toSave));
    } catch {
      // ignore
    }
  }, [cartelas]);
  const [selectedCartelaIds, setSelectedCartelaIds] = useState<number[]>([]);
  const [blockedCartelaIds, setBlockedCartelaIds] = useState<number[]>([]);
  const [blockedReasonsMap, setBlockedReasonsMap] = useState<Record<number, string>>({});
  const [serverSha256Hash, setServerSha256Hash] = useState<string | null>(null);
  const [otherPlayersLockedCartelas, setOtherPlayersLockedCartelas] = useState<
    OtherPlayerLockedCartela[]
  >([]);
  const [onlinePlayersCount, setOnlinePlayersCount] = useState<number>(1);
  const [winnersList, setWinnersList] = useState<WinnerAnnouncement[]>([]);
  const [verificationFailure, setVerificationFailure] = useState<VerificationFailureInfo | null>(
    null
  );
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [pendingVerificationCartelas, setPendingVerificationCartelas] = useState<
    { cartelaId: number; reason: string; winningCells?: [number, number][]; claimedAt: number }[]
  >([]);
  const [gameHistory, setGameHistory] = useState<GameHistoryRecord[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('ezi_regular_game_history_v1');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) return parsed;
        }
      } catch {}
    }
    return [];
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem('ezi_regular_game_history_v1', JSON.stringify(gameHistory.slice(0, 100)));
    } catch {}
  }, [gameHistory]);

  const [bingoCountdown, setBingoCountdown] = useState<number | null>(null);
  const [gameFinishedAt, setGameFinishedAt] = useState<number | null>(null);
  const [isPostTwoMinutes, setIsPostTwoMinutes] = useState<boolean>(false);
  const hasTriggered30sAlarmRef = useRef(false);
  const localUnregisteredIdsRef = useRef<Set<number>>(new Set());
  const pendingLockIdsRef = useRef<Set<number>>(new Set());
  const lastAppliedMatchIdRef = useRef<number | null>(
    (() => {
      if (typeof window !== 'undefined') {
        try {
          const saved = localStorage.getItem('ezi_regular_match_id_v1');
          const parsed = saved ? Number(saved) : NaN;
          return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
        } catch {}
      }
      return null;
    })()
  );
  const createEmptyManualMarks = () =>
    Array.from({ length: 5 }, (_, r) => Array.from({ length: 5 }, (__, col) => r === 2 && col === 2));
  const lastSpokenBallCountRef = useRef<number>(0);
  const lastSpokenBallRef = useRef<number | null>(null);
  const voiceEnabledRef = useRef<boolean>(voiceEnabled);
  const languageRef = useRef<Language>(language);
  const callSpeedSecRef = useRef<CallSpeed>(callSpeedSec);
  voiceEnabledRef.current = voiceEnabled;
  languageRef.current = language;
  callSpeedSecRef.current = callSpeedSec;

  // Pre-game registration countdown timer (synchronized with server)
  useEffect(() => {
    if (preGameCountdown === null) {
      hasTriggered30sAlarmRef.current = false;
      return;
    }
    // Sound alarm and announce when exactly 30s remain
    if (preGameCountdown === 30 && !hasTriggered30sAlarmRef.current) {
      hasTriggered30sAlarmRef.current = true;
      soundFX.playSixSecondCountdownAlert(language);
      setStatusNotice(
        language === 'ti'
          ? '⚠️ መፍለጢ! ጸወታ ክጅምር 30 ሰከንድ ተሪፉ ኣሎ! በጃኹም ካርቴላኹም ኣመዝግቡ።'
          : language === 'om'
          ? '⚠️ Beeksisa! Taphni eegaluuf sekondii 30 hafe! Maaloo kaartelaa keessan galmeessaa.'
          : language === 'en'
          ? '⚠️ Notice! Game starts in 30 seconds! Please register your cartelas now.'
          : '⚠️ ማሳወቂያ! ጨዋታው ሊጀምር 30 ሰከንድ ቀርቷል! እባክዎ ካርቴላዎን ያስመዝግቡ።'
      );
    }
    if (preGameCountdown <= 0) {
      setPreGameCountdown(null);
      hasTriggered30sAlarmRef.current = false;
      setIsPlaying(true);
      return;
    }
    // Standalone / offline fallback tick when not receiving server ticks
    if (!isServerRealtimeConnected) {
      const timer = setTimeout(() => {
        setPreGameCountdown((prev) => (prev !== null && prev > 0 ? prev - 1 : null));
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [preGameCountdown, language, isServerRealtimeConnected]);

  useEffect(() => {
    if (bingoCountdown === null) return;
    if (bingoCountdown <= 0) return;
    if (!isServerRealtimeConnected) {
      const timer = setTimeout(() => {
        setBingoCountdown((prev) => (prev && prev > 1 ? prev - 1 : 0));
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [bingoCountdown, isServerRealtimeConnected]);

  const handleResetGame = useCallback(() => {
    localUnregisteredIdsRef.current.clear();
    pendingLockIdsRef.current.clear();
    dispatchServerRoomAction({ mode: 'regular', action: 'reset_round' });
    setIsPlaying(false);
    setIsPaused(false);
    setCalledBalls([]);
    setActiveBall(null);
    setWinnersList([]);
    setVerificationFailure(null);
    setBlockedCartelaIds([]);
    setBlockedReasonsMap({});
    setGameFinishedAt(null);
    setIsPostTwoMinutes(false);
    setBingoCountdown(null);
    setPostGameResetCountdown(null);
    setPendingVerificationCartelas([]);
    setSelectedCartelaIds([]);
    setInspectedWinner(null);
    setCartelas((prev) =>
      prev
        .filter((c) => !c.isBonus)
        .map((c) => ({
          ...c,
          isRegistered: false,
          isBlocked: false,
          manualMarks: createEmptyManualMarks(),
        }))
    );
  }, []);

  // Post-game state: Liyu Bingo prepares a fresh round 3 minutes (180s) after finishing.
  useEffect(() => {
    if (!gameFinishedAt) {
      setIsPostTwoMinutes(false);
    }
  }, [gameFinishedAt]);

  useEffect(() => {
    if (winnersList.length > 0 || (calledBalls.length >= 75 && !isPlaying)) {
      if (gameFinishedAt === null) {
        setGameFinishedAt(Date.now());
        if (!isServerRealtimeConnected && bingoCountdown === null) {
          setBingoCountdown(15);
        }
      }
    }
  }, [winnersList.length, calledBalls.length, isPlaying, gameFinishedAt, bingoCountdown, isServerRealtimeConnected]);

  // Regular Bingo: Game is only finished when the bingo claim countdown has ended!
  // During bingoCountdown (while > 0), other players can still claim bingo.
  const isRegularGameFinished = Boolean(
    (winnersList.length > 0 && bingoCountdown === 0) ||
    (calledBalls.length >= 75 && !isPlaying) ||
    (gameFinishedAt !== null && bingoCountdown === 0)
  );

  // Offline fallback: when disconnected from server, count down 3 minutes (180s) after game finishes and prepare a fresh round
  useEffect(() => {
    if (isServerRealtimeConnected) return;
    if (isRegularGameFinished && postGameResetCountdown === null) {
      setPostGameResetCountdown(180);
    }
  }, [isServerRealtimeConnected, isRegularGameFinished, postGameResetCountdown]);

  useEffect(() => {
    if (isServerRealtimeConnected) return;
    if (postGameResetCountdown === null) return;
    if (postGameResetCountdown <= 0) {
      handleResetGame();
      return;
    }
    const timer = setTimeout(() => {
      setPostGameResetCountdown((prev) => (prev && prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => clearTimeout(timer);
  }, [isServerRealtimeConnected, postGameResetCountdown, handleResetGame]);

  const [localHeroBanners, setLocalHeroBanners] = useState<HeroBannerAd[]>([
    {
      id: 'hb-reg-1',
      title: 'Sun Bingo — መደበኛ ቢንጎ ከአሸናፊ ቅጦች ጋር!',
      subtitle: 'የአማርኛ ድምፅ ጥሪ · 80% ደራሽ!',
      badgeText: 'ልዩ ቦነስ',
      accentColor: 'emerald',
      isActive: true,
    },
  ]);
  const heroBanners = externalHeroBanners ?? localHeroBanners;
  const setHeroBanners = setLocalHeroBanners;
  const [localHomeAdsEnabled, setLocalHomeAdsEnabled] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      try {
        if (localStorage.getItem('sun_home_ads_enabled_v1') === 'false') return false;
      } catch {}
    }
    return true;
  });
  const effectiveHomeAdsEnabled = externalHomeAdsEnabled ?? localHomeAdsEnabled;
  const [localBankAccounts, setLocalBankAccounts] = useState<BankPaymentAccount[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('ezi_bank_accounts_v2');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } catch {}
    }
    return PAYMENT_ACCOUNTS;
  });
  const bankAccounts = externalBankAccounts && externalBankAccounts.length > 0 ? externalBankAccounts : localBankAccounts;
  const setBankAccounts = setLocalBankAccounts;
  const [requireDepositApproval, setRequireDepositApproval] = useState<boolean>(true);
  const [bonusCartelasForOver20, setBonusCartelasForOver20] = useState<number>(5);

  const t = TRANSLATIONS[language];
  const activePattern = useMemo(
    () => BINGO_PATTERNS.find((p) => p.id === activePatternId) || BINGO_PATTERNS[0],
    [activePatternId]
  );
  const effectivePatternCode = useMemo(
    () => getRuleShortCode(activePatternId, activePatternCode),
    [activePatternId, activePatternCode]
  );
  const localizedPatternName = getRuleTitleByLang(activePattern, language);

  const registeredCartelasCount = cartelas.filter((c) => c.isRegistered).length;
  const activePlayersCartelasCount =
    otherPlayersLockedCartelas.length + registeredCartelasCount;
  const prizeAmount =
    customPrizeAmount !== null
      ? customPrizeAmount
      : Number((Math.max(1, activePlayersCartelasCount) * stakeAmount * 0.8).toFixed(2));

  const roundFairData = useMemo(() => generateProvablyFairRound(gameMatchId), [gameMatchId]);

  // Subscribe to Server Regular Room Sync
  const applyServerRegularRoom = useCallback(
    (room?: ServerRoomStatePayload, lockedList?: ServerLockedCartelaItem[]) => {
      if (!room) return;
      const incomingMatchId = typeof room.gameMatchId === 'number' ? room.gameMatchId : null;
      const isNewRound =
        incomingMatchId !== null && lastAppliedMatchIdRef.current !== incomingMatchId;
      if (isNewRound) {
        lastSpokenBallCountRef.current = 0;
        lastSpokenBallRef.current = null;
      }

      setIsPlaying(room.isPlaying);
      setIsPaused(room.isPaused);
      if (typeof room.preGameCountdown === 'number' || room.preGameCountdown === null) {
        setPreGameCountdown(room.preGameCountdown);
      }
      if (typeof room.bingoClaimCountdown === 'number' || room.bingoClaimCountdown === null) {
        setBingoCountdown(room.bingoClaimCountdown);
      }
      setWinnerDisplayCountdown(room.winnerDisplayCountdown);
      if (typeof room.postGameResetCountdown === 'number' || room.postGameResetCountdown === null) {
        setPostGameResetCountdown(room.postGameResetCountdown);
      }
      const nextBalls = room.calledBalls || [];
      setCalledBalls(nextBalls);
      setActiveBall(room.activeBall);
      if (nextBalls.length === 0) {
        lastSpokenBallCountRef.current = 0;
        lastSpokenBallRef.current = null;
      } else {
        const latestBall = nextBalls[nextBalls.length - 1] ?? room.activeBall;
        if (
          latestBall !== null &&
          nextBalls.length > lastSpokenBallCountRef.current &&
          latestBall !== lastSpokenBallRef.current
        ) {
          lastSpokenBallCountRef.current = nextBalls.length;
          lastSpokenBallRef.current = latestBall;
          soundFX.speakBall(
            latestBall,
            voiceEnabledRef.current,
            languageRef.current,
            (room.callSpeedSec as CallSpeed) || callSpeedSecRef.current,
            `regular-${room.gameMatchId}`
          );
        }
      }
      if (typeof room.activePatternId === 'number') {
        setActivePatternId(room.activePatternId);
      }
      if (typeof room.activePatternCode === 'string' && room.activePatternCode) {
        const resolvedCode =
          typeof room.activePatternId === 'number'
            ? getRuleShortCode(room.activePatternId, room.activePatternCode)
            : room.activePatternCode;
        setActivePatternCode(resolvedCode);
        try {
          localStorage.setItem('sun_active_pattern_code', resolvedCode);
        } catch {}
      }
      if (typeof room.stakeAmount === 'number') {
        setStakeAmount(room.stakeAmount);
      }
      if (typeof room.prizeAmount === 'number' && room.prizeAmount >= 0) {
        setCustomPrizeAmount(room.prizeAmount > 0 ? room.prizeAmount : null);
      }
      if (typeof room.callSpeedSec === 'number') {
        setCallSpeedSec(room.callSpeedSec as CallSpeed);
      }
      if (typeof room.bonusCartelasForOver20 === 'number') {
        setBonusCartelasForOver20(room.bonusCartelasForOver20);
      }
      if (Array.isArray(room.winnersList)) {
        setWinnersList(room.winnersList);
      }
      if (Array.isArray(room.blockedCartelaIds)) {
        setBlockedCartelaIds(room.blockedCartelaIds);
      }
      if (room.sha256Hash) {
        setServerSha256Hash(room.sha256Hash);
      }
      if (incomingMatchId !== null) {
        setGameMatchId(incomingMatchId);
        if (isNewRound) {
          lastAppliedMatchIdRef.current = incomingMatchId;
          try {
            localStorage.setItem('ezi_regular_match_id_v1', String(incomingMatchId));
          } catch {}
          localUnregisteredIdsRef.current.clear();
          pendingLockIdsRef.current.clear();
          setBlockedReasonsMap({});
          setVerificationFailure(null);
          setPendingVerificationCartelas([]);
          setGameFinishedAt(null);
          setIsPostTwoMinutes(false);
          setPostGameResetCountdown(room.postGameResetCountdown ?? null);
          setInspectedWinner(null);
          setSelectedCartelaIds([]);
        }
      }
      if (typeof room.adminRoomMessage === 'string') {
        setAdminRoomMessage(room.adminRoomMessage);
      }
      if (typeof room.adminRoomMessageAt === 'string') {
        setAdminRoomMessageAt(room.adminRoomMessageAt);
      }
      if (Array.isArray(room.gameHistory) && room.gameHistory.length > 0) {
        setGameHistory((prev) => {
          const map = new Map<number, GameHistoryRecord>();
          for (const item of room.gameHistory!) {
            map.set(item.gameMatchId, {
              id: item.id || `rgh-${item.gameMatchId}`,
              gameMatchId: item.gameMatchId,
              timestamp: item.timestamp,
              stakeAmount: item.stakeAmount,
              prizeAmount: item.prizeAmount,
              patternTitle: item.patternTitle || activePattern.titleAm,
              totalBallsCalled: item.totalBallsCalled || 0,
              lastBall: item.lastBall || 0,
              calledBallsSnapshot: item.calledBallsSnapshot || [],
              winners: item.winners || [],
              provablyFairHash: item.provablyFairHash,
              participantPhones: item.participantPhones,
              participantCartelasByPhone: item.participantCartelasByPhone,
            });
          }
          for (const item of prev) {
            if (!map.has(item.gameMatchId)) {
              map.set(item.gameMatchId, item);
            }
          }
          return Array.from(map.values()).sort((a, b) => b.gameMatchId - a.gameMatchId);
        });
      }
      if (Array.isArray(lockedList)) {
        const myClientId = getDeviceClientId();
        const myPhone = (currentUser?.phone || '').trim();
        const others = lockedList
          .filter((item) =>
            item.clientId ? item.clientId !== myClientId : item.ownerPhone !== myPhone
          )
          .map((item) => ({
            cartelaId: item.cartelaId,
            ownerName: item.ownerName,
            ownerPhone: item.ownerPhone,
            clientId: item.clientId,
            isRegistered: Boolean(item.isRegistered ?? true),
          }));
        setOtherPlayersLockedCartelas(others);

        const otherIdSet = new Set(others.map((o) => o.cartelaId));

        // Keep and restore my own registered cartelas, and remove any cartela locked by another player
        const mine = lockedList.filter((item) =>
          item.clientId ? item.clientId === myClientId : item.ownerPhone === myPhone
        );
        const blockedSet = new Set<number>(
          Array.isArray(room.blockedCartelaIds) ? room.blockedCartelaIds : []
        );
        const isPreGameWaiting =
          !room.isPlaying && room.calledBalls.length === 0 && room.winnersList.length === 0;

        setCartelas((prev) => {
          const mineMap = new Map(mine.map((m) => [m.cartelaId, m]));
          let changed = false;
          const filtered = prev.filter((card) => {
            if (otherIdSet.has(card.id) && !mineMap.has(card.id)) {
              changed = true;
              return false;
            }
            if (card.isBonus && !mineMap.has(card.id) && (isNewRound || (isPreGameWaiting && !pendingLockIdsRef.current.has(card.id)))) {
              changed = true;
              return false;
            }
            return true;
          });
          const updated = filtered.map((card) => {
            const mineEntry = mineMap.get(card.id);
            const serverSaysBlocked = blockedSet.has(card.id);

            if (isNewRound) {
              const nextReg = Boolean(mineEntry);
              const nextBonus = Boolean(mineEntry?.isBonus);
              const nextMarks = createEmptyManualMarks();
              if (
                card.isRegistered !== nextReg ||
                card.isBlocked !== serverSaysBlocked ||
                Boolean(card.isBonus) !== nextBonus ||
                card.manualMarks.some((row, r) => row.some((v, c) => v !== (r === 2 && c === 2)))
              ) {
                changed = true;
                return {
                  ...card,
                  isRegistered: nextReg,
                  isBonus: nextBonus,
                  isBlocked: serverSaysBlocked,
                  manualMarks: nextMarks,
                };
              }
              return card;
            }

            let nextCard = card;
            if (mineEntry && !localUnregisteredIdsRef.current.has(card.id)) {
              if (!nextCard.isRegistered) {
                changed = true;
                nextCard = { ...nextCard, isRegistered: true };
              }
            } else if (
              !mineEntry &&
              nextCard.isRegistered &&
              isPreGameWaiting &&
              !pendingLockIdsRef.current.has(card.id)
            ) {
              changed = true;
              nextCard = { ...nextCard, isRegistered: false, isBlocked: serverSaysBlocked };
            }

            if (nextCard.isBlocked !== serverSaysBlocked) {
              changed = true;
              nextCard = { ...nextCard, isBlocked: serverSaysBlocked };
            }
            return nextCard;
          });
          const existingIds = new Set(updated.map((c) => c.id));
          for (const m of mine) {
            if (!existingIds.has(m.cartelaId) && !localUnregisteredIdsRef.current.has(m.cartelaId)) {
              changed = true;
              updated.push({
                ...generateCartelaById(m.cartelaId),
                isRegistered: true,
                isBonus: Boolean(m.isBonus),
                isBlocked: blockedSet.has(m.cartelaId),
              });
            }
          }
          return changed ? updated : prev;
        });
      }
    },
    [currentUser?.phone]
  );

  useEffect(() => {
    const unsub = subscribeRealtimeRoomSync((msg, connected) => {
      setIsServerRealtimeConnected(connected);
      if (msg.regularRoom) {
        applyServerRegularRoom(msg.regularRoom, msg.regularLockedCartelas);
      }
      if (!externalHeroBanners && Array.isArray(msg.homeHeroAds) && msg.homeHeroAds.length > 0) {
        setHeroBanners(msg.homeHeroAds);
      }
      if (typeof msg.homeAdsEnabled === 'boolean') {
        setLocalHomeAdsEnabled(msg.homeAdsEnabled);
      }
      if (typeof msg.requireDepositApproval === 'boolean') {
        setRequireDepositApproval(msg.requireDepositApproval);
      }
    });
    return unsub;
  }, [applyServerRegularRoom, externalHeroBanners]);

  const refreshRegularRoomState = useCallback(() => {
    const devPhone = getOrCreateDevicePlayerIdentity().phone;
    fetch(
      buildApiUrl(
        `/api/live-room/state?mode=regular&clientId=${encodeURIComponent(getDeviceClientId())}${
          devPhone ? `&phone=${encodeURIComponent(devPhone)}` : ''
        }`
      ),
      {
        credentials: 'include',
        headers: {
          ...getAdminAuthHeaders(),
          ...getPlayerAuthHeaders(devPhone),
        },
      }
    )
      .then((r) => r.json())
      .then((data) => {
        if (data?.ok && data.accountToken && data.player?.phone) {
          saveSignedAccountToken(data.player.phone, data.accountToken);
        }
        if (data?.ok && data.playerAuthorized && data.player && typeof data.player.balance === 'number') {
          const sp = data.player;
          const spPhoneNorm = normalizePhoneKey(sp.phone || '');
          setUsers((prev) => {
            if (!prev[0]) return prev;
            const myPhoneNorm = normalizePhoneKey(prev[0].phone || '');
            if (spPhoneNorm && myPhoneNorm && spPhoneNorm !== myPhoneNorm) return prev;
            const nextBal = Number(sp.balance);
            if (!Number.isFinite(nextBal)) return prev;
            if (
              prev[0].balance === nextBal &&
              prev[0].withdrawableBalance === (typeof sp.withdrawableBalance === 'number' ? sp.withdrawableBalance : prev[0].withdrawableBalance) &&
              prev[0].bonusBalance === (typeof sp.bonusBalance === 'number' ? sp.bonusBalance : prev[0].bonusBalance)
            ) {
              return prev;
            }
            return prev.map((u, idx) =>
              idx === 0
                ? {
                    ...u,
                    name: sp.name || u.name,
                    balance: nextBal,
                    ...(typeof sp.withdrawableBalance === 'number'
                      ? { withdrawableBalance: sp.withdrawableBalance }
                      : {}),
                    ...(typeof sp.bonusBalance === 'number'
                      ? { bonusBalance: sp.bonusBalance }
                      : {}),
                    ...(typeof sp.nonWithdrawableBonus === 'number'
                      ? { nonWithdrawableBonus: sp.nonWithdrawableBonus }
                      : {}),
                    isBlocked: typeof sp.isBlocked === 'boolean' ? sp.isBlocked : u.isBlocked,
                  }
                : u
            );
          });
        }
        if (data?.ok && data.regularRoom) {
          setIsServerRealtimeConnected(true);
          applyServerRegularRoom(data.regularRoom, data.regularLockedCartelas);
        }
        if (data?.ok && !externalHeroBanners && Array.isArray(data.homeHeroAds) && data.homeHeroAds.length > 0) {
          setHeroBanners(data.homeHeroAds);
        }
        if (data?.ok && typeof data.homeAdsEnabled === 'boolean') {
          setLocalHomeAdsEnabled(data.homeAdsEnabled);
        }
      })
      .catch(() => setIsServerRealtimeConnected(false));
  }, [applyServerRegularRoom, externalHeroBanners]);

  useEffect(() => {
    refreshRegularRoomState();
  }, [refreshRegularRoomState]);

  const lockOrUnlockRegularCartela = useCallback(
    (cartelaId: number, action: 'lock' | 'unlock') => {
      if (action === 'lock') {
        pendingLockIdsRef.current.add(cartelaId);
      }
      fetch(buildApiUrl('/api/live-room/lock-cartela'), {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          ...getPlayerAuthHeaders(currentUser?.phone),
        },
        body: JSON.stringify({
          mode: 'regular',
          stakeAmount,
          cartelaId,
          phone: currentUser?.phone || '0942742684',
          name: currentUser?.name || 'Player',
          clientId: getDeviceClientId(),
          action,
        }),
      })
        .then((r) => r.json())
        .then((data) => {
          pendingLockIdsRef.current.delete(cartelaId);
          if (data?.lockedByOther) {
            setCartelas((prev) => prev.filter((c) => c.id !== cartelaId));
            setStatusNotice(
              languageRef.current === 'ti'
                ? `ካርቴላ #${cartelaId} ብካልእ ተጻዋታይ ተታሒዙ እዩ! በጃኹም ካልእ ምረጹ።`
                : languageRef.current === 'om'
                ? `Kaartelaan #${cartelaId} taphataa biraatiin qabameera! Maaloo kan biraa filadhu.`
                : languageRef.current === 'en'
                ? `Cartela #${cartelaId} is taken by another player! Please pick another.`
                : `ካርቴላ #${cartelaId} በሌላ ተጫዋች ተይዟል! እባክዎ ሌላ ይምረጡ።`
            );
          } else if (data?.gameAlreadyStarted) {
            setCartelas((prev) =>
              prev.map((c) => (c.id === cartelaId ? { ...c, isRegistered: false } : c))
            );
            setStatusNotice(
              languageRef.current === 'ti'
                ? 'ጸወታ ስለዝተጀመረ ሓድሽ ካርቴላ ምምዝጋብ ኣይከኣልን!'
                : languageRef.current === 'om'
                ? 'Taphni waan eegaleef kaartelaa haaraa galmeessuun hin danda’amu!'
                : languageRef.current === 'en'
                ? 'Cannot register a new cartela because the game has already started!'
                : 'ጨዋታው ስለተጀመረ አዲስ ካርቴላ መመዝገብ አይቻልም!'
            );
          }
          if (data?.room) {
            applyServerRegularRoom(data.room, data.lockedCartelas);
          }
        })
        .catch(() => {
          pendingLockIdsRef.current.delete(cartelaId);
        });
    },
    [stakeAmount, currentUser?.phone, currentUser?.name, applyServerRegularRoom]
  );

  const drawNextBall = useCallback(() => {
    if (isServerRealtimeConnected) {
      dispatchServerRoomAction({ mode: 'regular', action: 'draw_next' });
      return;
    }
    setCalledBalls((prev) => {
      if (prev.length >= 75) {
        setIsPlaying(false);
        return prev;
      }
      const calledSet = new Set(prev);
      const nextBall = roundFairData.predeterminedBalls.find((b) => !calledSet.has(b));
      if (!nextBall) return prev;
      setActiveBall(nextBall);
      soundFX.speakBall(nextBall, voiceEnabled, language, callSpeedSec);
      return [...prev, nextBall];
    });
  }, [isServerRealtimeConnected, roundFairData, voiceEnabled, language, callSpeedSec]);

  const handleTogglePause = useCallback(() => {
    if (isServerRealtimeConnected) {
      dispatchServerRoomAction({
        mode: 'regular',
        action: 'toggle_pause',
        isAdminOverride: true,
      });
      return;
    }
    if (!isPlaying) {
      setPreGameCountdown(null);
      setIsPlaying(true);
      setIsPaused(false);
      if (calledBalls.length === 0) {
        drawNextBall();
      }
    } else {
      setIsPaused((prev) => !prev);
    }
  }, [isServerRealtimeConnected, isPlaying, calledBalls.length, drawNextBall]);

  const handleChangeSpeed = useCallback((spd: CallSpeed) => {
    setCallSpeedSec(spd);
    dispatchServerRoomAction({
      mode: 'regular',
      action: 'set_speed',
      callSpeedSec: spd,
    });
  }, []);

  const handleDrawNextManual = useCallback(() => {
    drawNextBall();
  }, [drawNextBall]);

  const REGULAR_MAX_POOL_CARTELAS = 70000;

  // Automatic bonus cartelas for over 20 registered:
  // "ቦነስ እየሰጠ አደለም ከ 20 በላይ ላስመዘገበ ብቻ"
  const applyBonusIfApplicable = useCallback(
    (cards: CartelaCard[]): CartelaCard[] => {
      const regularRegistered = cards.filter((c) => !c.isBonus && c.isRegistered);
      const currentBonus = cards.filter((c) => c.isBonus);

      // Only give bonus if strictly MORE THAN 20 cartelas are registered (> 20)
      if (regularRegistered.length <= 20) {
        if (currentBonus.length > 0) {
          currentBonus.forEach((b) => lockOrUnlockRegularCartela(b.id, 'unlock'));
          return cards.filter((c) => !c.isBonus);
        }
        return cards;
      }

      // If > 20 registered, grant +bonusCartelasForOver20 (default 5) bonus cards
      const targetBonusCount = bonusCartelasForOver20 || 5;
      if (currentBonus.length >= targetBonusCount) {
        return cards;
      }

      const existingIds = new Set(cards.map((c) => c.id));
      const otherLockedSet = new Set(otherPlayersLockedCartelas.map((o) => o.cartelaId));
      const newlyAdded: CartelaCard[] = [];
      let candidate = 101;
      while (
        newlyAdded.length < targetBonusCount - currentBonus.length &&
        candidate <= REGULAR_MAX_POOL_CARTELAS
      ) {
        if (!existingIds.has(candidate) && !otherLockedSet.has(candidate)) {
          existingIds.add(candidate);
          const bonusCard: CartelaCard = {
            ...generateCartelaById(candidate),
            isRegistered: true,
            isBonus: true,
          };
          newlyAdded.push(bonusCard);
          lockOrUnlockRegularCartela(candidate, 'lock');
        }
        candidate++;
      }

      if (newlyAdded.length > 0) {
        setStatusNotice(
          `🎁 ከ20 በላይ (21+) ካርቴላ ስላስመዘገቡ +${newlyAdded.length} ነፃ ቦነስ ካርቴላ ተሰጥቶዎታል!`
        );
        return [...cards, ...newlyAdded];
      }
      return cards;
    },
    [bonusCartelasForOver20, lockOrUnlockRegularCartela, otherPlayersLockedCartelas]
  );

  const handleToggleRegister = (cid: number) => {
    if (isPlaying || calledBalls.length > 0 || winnersList.length > 0) return;
    const isLockedByOther = otherPlayersLockedCartelas.some((o) => o.cartelaId === cid);
    if (isLockedByOther) {
      setCartelas((prev) => prev.filter((c) => c.id !== cid));
      setStatusNotice(
        language === 'ti'
          ? `ካርቴላ #${cid} ብካልእ ተጻዋታይ ተታሒዙ እዩ! በጃኹም ካልእ ምረጹ።`
          : language === 'om'
          ? `Kaartelaan #${cid} taphataa biraatiin qabameera! Maaloo kan biraa filadhu.`
          : language === 'en'
          ? `Cartela #${cid} is taken by another player! Please pick another.`
          : `ካርቴላ #${cid} በሌላ ተጫዋች ተይዟል! እባክዎ ሌላ ይምረጡ።`
      );
      return;
    }
    const existingTarget = cartelas.find((c) => c.id === cid);
    if (existingTarget && !existingTarget.isRegistered && stakeAmount > 0) {
      const alreadyRegisteredNonBonus = cartelas.filter((c) => c.isRegistered && !c.isBonus).length;
      const nextNonBonus = existingTarget.isBonus
        ? alreadyRegisteredNonBonus
        : alreadyRegisteredNonBonus + 1;
      const bonusCount = getCartelaBonusCount(nextNonBonus);
      const requiredTotal = Number((Math.max(0, nextNonBonus - bonusCount) * stakeAmount).toFixed(2));
      if (currentUser && Number(currentUser.balance ?? 0) + 0.01 < Number(requiredTotal)) {
        soundFX.playErrorBuzzer();
        setStatusNotice(
          language === 'ti'
            ? `እኹል ቀሪ ሒሳብ የብልኩምን! ካርቴላ #${cid} ንምምዝጋብ ${requiredTotal} ETB የድሊ።`
            : language === 'om'
            ? `Hafteen gahaan hin jiru! Kaartelaa #${cid} galmeessuuf ${requiredTotal} ETB barbaachisa.`
            : language === 'en'
            ? `Insufficient balance! ${requiredTotal} ETB is required to register Cartela #${cid}.`
            : `በቂ ቀሪ ሂሳብ የለዎትም! ካርቴላ #${cid} ለማስመዝገብ ${requiredTotal} ETB ያስፈልጋል።`
        );
        return;
      }
    }
    setCartelas((prev) => {
      const target = prev.find((c) => c.id === cid);
      if (!target) return prev;
      const willBeRegistered = !target.isRegistered;
      if (willBeRegistered) {
        localUnregisteredIdsRef.current.delete(cid);
      } else {
        localUnregisteredIdsRef.current.add(cid);
      }
      lockOrUnlockRegularCartela(cid, willBeRegistered ? 'lock' : 'unlock');
      const updated = prev.map((c) =>
        c.id === cid ? { ...c, isRegistered: willBeRegistered } : c
      );
      return applyBonusIfApplicable(updated);
    });
  };

  const handleAddBatchCartelas = (requestedCount: number) => {
    const otherLockedSet = new Set(otherPlayersLockedCartelas.map((o) => o.cartelaId));
    setCartelas((prev) => {
      const existingIds = new Set(prev.map((c) => c.id));
      const blockedSet = new Set(blockedCartelaIds);
      const newCards: CartelaCard[] = [...prev];

      const pickUniqueId = () => {
        let candidate = Math.floor(Math.random() * REGULAR_MAX_POOL_CARTELAS) + 1;
        let attempts = 0;
        while (
          (existingIds.has(candidate) ||
            blockedSet.has(candidate) ||
            otherLockedSet.has(candidate)) &&
          attempts < 1000
        ) {
          candidate = Math.floor(Math.random() * REGULAR_MAX_POOL_CARTELAS) + 1;
          attempts++;
        }
        existingIds.add(candidate);
        return candidate;
      };

      const limit = stakeAmount === 0 ? 10 : 30;
      const slotsAvailable = Math.max(0, limit - newCards.filter((c) => !c.isBonus).length);
      const toAddPaid = Math.min(requestedCount, slotsAvailable);

      for (let i = 0; i < toAddPaid; i++) {
        const id = pickUniqueId();
        localUnregisteredIdsRef.current.add(id);
        newCards.push({
          ...generateCartelaById(id),
          isRegistered: false,
          isBonus: false,
        });
      }

      return newCards;
    });
  };

  const handleAddSpecificCartela = (id: number) => {
    if (otherPlayersLockedCartelas.some((o) => o.cartelaId === id)) {
      setStatusNotice(
        language === 'ti'
          ? `ካርቴላ #${id} ብካልእ ተጻዋታይ ተታሒዙ እዩ! በጃኹም ካልእ ምረጹ።`
          : language === 'om'
          ? `Kaartelaan #${id} taphataa biraatiin qabameera! Maaloo kan biraa filadhu.`
          : language === 'en'
          ? `Cartela #${id} is taken by another player! Please pick another.`
          : `ካርቴላ #${id} በሌላ ተጫዋች ተይዟል! እባክዎ ሌላ ይምረጡ።`
      );
      return;
    }
    const limit = stakeAmount === 0 ? 10 : 30;
    if (cartelas.filter((c) => !c.isBonus).length >= limit) {
      if (stakeAmount === 0) {
        setStatusNotice(
          language === 'ti'
            ? 'ኣብ ነፃ ጸወታ ሓደ ተጻዋታይ ክሳብ 10 ካርቴላ ጥራይ እዩ ዝፍቀድ!'
            : language === 'om'
            ? 'Tapha bilisaa irratti taphataan tokko kaartelaa 10 qofa hayyamama!'
            : language === 'en'
            ? 'Maximum 10 cartelas allowed per player in a free game!'
            : 'በነፃ ጨዋታ አንድ ተጫዋች እስከ 10 ካርቴላ ብቻ ነው የሚፈቀደው!'
        );
      }
      return;
    }
    localUnregisteredIdsRef.current.add(id);
    setCartelas((prev) => {
      if (prev.some((c) => c.id === id)) return prev;
      return [
        ...prev,
        {
          ...generateCartelaById(id),
          isRegistered: false,
          isBonus: false,
        },
      ];
    });
  };

  const handleClaimBingo = (cartela: CartelaCard) => {
    if (!isPlaying && calledBalls.length === 0) {
      setStatusNotice(
        language === 'ti'
          ? 'ጸወታ ገና ኣይተጀመረን!'
          : language === 'om'
          ? 'Taphni ammallee hin eegalle!'
          : language === 'en'
          ? 'The game has not started yet!'
          : 'ጨዋታው ገና አልጀመረም!'
      );
      return;
    }
    const result = verifyCartelaBingo(cartela, calledBalls, activeBall, activePattern);
    if (result.isValid) {
      setIsPlaying(false);
      soundFX.playVictoryFanfare();
      const nextCount = winnersList.some((w) => w.cartelaId === cartela.id)
        ? winnersList.length
        : winnersList.length + 1;
      const equalShare = Number((prizeAmount / nextCount).toFixed(2));
      const winningBall = activeBall || (calledBalls.length > 0 ? calledBalls[calledBalls.length - 1] : 1);
      const winnerObj: WinnerAnnouncement = {
        cartelaId: cartela.id,
        userName: currentUser?.name || 'Player',
        prizeAmount: equalShare,
        winningCells: result.winningCells,
        winningShapeGroups: result.winningShapeGroups,
        lastBall: winningBall,
        calledBallsSnapshot: [...calledBalls],
        patternTitle: activePattern.titleAm,
        timestamp: new Date().toLocaleString(),
      };
      setWinnersList((prev) => {
        if (prev.some((w) => w.cartelaId === winnerObj.cartelaId)) return prev;
        return [...prev.map((w) => ({ ...w, prizeAmount: equalShare })), winnerObj];
      });
      setInspectedWinner(winnerObj);

      const histRecord: GameHistoryRecord = {
        id: `rgh-${Date.now()}`,
        gameMatchId,
        timestamp: new Date().toLocaleString(),
        stakeAmount,
        prizeAmount: equalShare,
        patternTitle: activePattern.titleAm,
        totalBallsCalled: calledBalls.length,
        lastBall: winningBall,
        calledBallsSnapshot: [...calledBalls],
        playedByCurrentUser: true,
        myRegisteredCartelaIds: cartelas.filter((c) => c.isRegistered).map((c) => c.id),
        provablyFairHash: serverSha256Hash || roundFairData.sha256Hash,
        winners: [
          {
            cartelaId: cartela.id,
            userName: currentUser?.name || 'Player',
            prizeAmount: equalShare,
            winningCells: result.winningCells,
            winningShapeGroups: result.winningShapeGroups,
          },
        ],
      };
      setGameHistory((prev) => [histRecord, ...prev.filter((h) => h.gameMatchId !== gameMatchId)]);
      if (!gameFinishedAt) {
        setGameFinishedAt(Date.now());
      }
      // One single 30s countdown: do not reset when 2nd or 3rd claim occurs!
      setBingoCountdown((prev) => (prev !== null && prev > 0 ? prev : 30));
      setUsers((prev) =>
        prev.map((u, idx) => (idx === 0 ? { ...u, balance: Number((u.balance + equalShare).toFixed(2)) } : u))
      );
      dispatchServerRoomAction({
        mode: 'regular',
        action: 'claim_win',
        winner: winnerObj,
        winnerPhone: currentUser?.phone || '0942742684',
      });
    } else if (result.needsAdminVerification || result.isPatternComplete) {
      // Completed pattern across complex or multi-way winning rule:
      // Route to Admin Verification as requested: "ባንተ ሚፀድቀዉ ዉስብ ስብ ከሆነብህ admin እንዲያረጋግጠዉ አርግ"
      soundFX.playNotificationChime();
      const pendingReason =
        result.reasonAm ||
        'የተሟላ ቢንጎ ሰርቷል! በማረጋገጥ ላይ ነው።';
      setStatusNotice(
        language === 'ti'
          ? `📋 ካርቴላ #${cartela.id} ቅርጹ ኣማሊኡ! ኣብ መስርሕ ምርግጋጽ ኣሎ።`
          : language === 'om'
          ? `📋 Kaartelaan #${cartela.id} boca guuteera! Mirkaneessa irra jira.`
          : language === 'en'
          ? `📋 Cartela #${cartela.id} completed the pattern! Pending verification.`
          : `📋 ካርቴላ #${cartela.id} ቅጡን አሟልቷል! በማረጋገጥ ላይ ነው።`
      );
      setPendingVerificationCartelas((prev) => [
        ...prev.filter((p) => p.cartelaId !== cartela.id),
        {
          cartelaId: cartela.id,
          reason: pendingReason,
          winningCells: result.winningCells,
          claimedAt: Date.now(),
        },
      ]);
      dispatchServerRoomAction({
        mode: 'regular',
        action: 'submit_pending_claim',
        cartelaId: cartela.id,
        reason: pendingReason,
        winningCells: result.winningCells,
      });
    } else {
      soundFX.playErrorBuzzer();
      const blockReason =
        result.reasonAm ||
        'የተሳሳተ ቢንጎ! ምንም የተሟላ ቅጥ የለም።';

      // Automatically block the cartela when false bingo with no completed pattern occurs
      setBlockedCartelaIds((prev) => (prev.includes(cartela.id) ? prev : [...prev, cartela.id]));
      setBlockedReasonsMap((prev) => ({ ...prev, [cartela.id]: blockReason }));
      setCartelas((prev) =>
        prev.map((c) => (c.id === cartela.id ? { ...c, isBlocked: true } : c))
      );
      setVerificationFailure({
        cartelaId: cartela.id,
        reasonAm: blockReason,
        missingNumbers: result.missingNumbers,
        lastBallIncluded: result.lastBallIncluded,
        countdownSeconds: 15,
      });
      dispatchServerRoomAction({
        mode: 'regular',
        action: 'block_cartela',
        cartelaId: cartela.id,
        reason: blockReason,
      });
    }
  };

  const handleManualApproveWinner = useCallback((cartelaId: number) => {
    let targetCard = cartelas.find((c) => c.id === cartelaId);
    if (!targetCard) {
      targetCard = generateCartelaById(cartelaId);
    }
    // Unblock if blocked
    setBlockedCartelaIds((prev) => prev.filter((b) => b !== cartelaId));
    setCartelas((prev) => prev.map((c) => (c.id === cartelaId ? { ...c, isBlocked: false, isRegistered: true } : c)));

    setIsPlaying(false);
    soundFX.playVictoryFanfare();
    const winningBall = activeBall || (calledBalls.length > 0 ? calledBalls[calledBalls.length - 1] : 1);
    const winnerObj: WinnerAnnouncement = {
      cartelaId: targetCard.id,
      userName: `Cartela #${targetCard.id} (Admin Verified)`,
      prizeAmount: prizeAmount,
      winningCells: [],
      lastBall: winningBall,
      calledBallsSnapshot: [...calledBalls],
      patternTitle: `${activePattern.titleAm} (በአድሚን የተረጋገጠ)`,
      timestamp: new Date().toLocaleString(),
    };
    setWinnersList((prev) => {
      if (prev.some((w) => w.cartelaId === cartelaId)) return prev;
      return [...prev, winnerObj];
    });
    setInspectedWinner(winnerObj);
    if (!gameFinishedAt) {
      setGameFinishedAt(Date.now());
    }
    setBingoCountdown(30);
    setStatusNotice(
      language === 'ti'
        ? `🏆 ካርቴላ #${cartelaId} ብውሳነ ኣድሚን ተዓዋቲ ኮይኑ ጸዲቑ!`
        : language === 'om'
        ? `🏆 Kaartelaan #${cartelaId} murtoo bulchaatiin mo’ataa ta’ee mirkanaa’eera!`
        : language === 'en'
        ? `🏆 Cartela #${cartelaId} approved as winner by Admin!`
        : `🏆 ካርቴላ #${cartelaId} በአድሚን ውሳኔ አሸናፊ ሆኖ ፀድቋል!`
    );
    dispatchServerRoomAction({
      mode: 'regular',
      action: 'claim_win',
      winner: winnerObj,
      winnerPhone: currentUser?.phone || '0942742684',
      isAdminOverride: true,
    });
  }, [cartelas, activeBall, calledBalls, prizeAmount, activePattern.titleAm, gameFinishedAt, currentUser?.phone, language]);

  const handleSelectPattern = (patternId: number) => {
    setActivePatternId(patternId);
    const nextCode = getRuleShortCode(patternId, null);
    setActivePatternCode(nextCode);
    try {
      localStorage.setItem('sun_regular_active_pattern_id', String(patternId));
      localStorage.setItem('sun_active_pattern_code', nextCode);
    } catch {}
    setIsPatternExplicitlySelected(true);
    setIsPostTwoMinutes(false);
    const chosen = BINGO_PATTERNS.find((p) => p.id === patternId);
    if (chosen) {
      const ruleName = getRuleTitleByLang(chosen, language);
      setStatusNotice(
        language === 'ti'
          ? `🎯 ዝተመረጸ ጸወታ፦ ${ruleName} (${nextCode})`
          : language === 'om'
          ? `🎯 Tapha Filatame: ${ruleName} (${nextCode})`
          : language === 'en'
          ? `🎯 Selected Pattern: ${ruleName} (${nextCode})`
          : `🎯 የተመረጠው ጨዋታ፦ ${ruleName} (${nextCode})`
      );
    }
    dispatchServerRoomAction({
      mode: 'regular',
      action: 'update_settings',
      activePatternId: patternId,
      activePatternCode: nextCode,
    });
  };

  const handleApprovePendingClaim = useCallback(
    (cartelaId: number) => {
      setPendingVerificationCartelas((prev) => prev.filter((p) => p.cartelaId !== cartelaId));
      handleManualApproveWinner(cartelaId);
    },
    [handleManualApproveWinner]
  );

  const handleRejectPendingClaim = useCallback((cartelaId: number) => {
    setPendingVerificationCartelas((prev) => prev.filter((p) => p.cartelaId !== cartelaId));
    setStatusNotice(
      languageRef.current === 'ti'
        ? `ካርቴላ #${cartelaId} ብኣድሚን ተነጺጉ።`
        : languageRef.current === 'om'
        ? `Kaartelaan #${cartelaId} bulchaadhaan fudhatama dhabeera.`
        : languageRef.current === 'en'
        ? `Cartela #${cartelaId} rejected by Admin.`
        : `ካርቴላ #${cartelaId} በአድሚን ውድቅ ተደርጓል።`
    );
  }, []);

  const handleSetRegistrationMinutes = (minutes: number) => {
    setRegistrationMinutes(minutes);
    setIsPlaying(false);
    setIsPaused(false);
    setCalledBalls([]);
    setActiveBall(null);
    setWinnersList([]);
    setGameFinishedAt(null);
    setBingoCountdown(null);
    setIsPostTwoMinutes(false);
    hasTriggered30sAlarmRef.current = false;
    if (minutes > 0) {
      localUnregisteredIdsRef.current.clear();
      pendingLockIdsRef.current.clear();
      setBlockedCartelaIds([]);
      setBlockedReasonsMap({});
      setVerificationFailure(null);
      setPendingVerificationCartelas([]);
      setSelectedCartelaIds([]);
      setInspectedWinner(null);
      setCartelas((prev) =>
        prev
          .filter((c) => !c.isBonus)
          .map((c) => ({
            ...c,
            isRegistered: false,
            isBlocked: false,
            manualMarks: createEmptyManualMarks(),
          }))
      );
      setPreGameCountdown(minutes * 60);
      setStatusNotice(
        language === 'ti'
          ? `⏱️ ናይ ${minutes} ደቒቕ መመዝገቢ ሰዓት ተጀሚሩ! በጃኹም ካርቴላኹም ኣመዝግቡ።`
          : language === 'om'
          ? `⏱️ Yeroon galmee daqiiqaa ${minutes} eegaleera! Maaloo kaartelaa keessan galmeessaa.`
          : language === 'en'
          ? `⏱️ ${minutes}-minute registration timer started! Please register your cartelas.`
          : `⏱️ የ ${minutes} ደቂቃ የምዝገባ ሰዓት ተጀምሯል! እባክዎ ካርቴላዎን ያስመዝግቡ።`
      );
    } else {
      setPreGameCountdown(null);
    }
    dispatchServerRoomAction({
      mode: 'regular',
      action: 'update_settings',
      registrationMinutes: minutes,
      countdownSeconds: minutes > 0 ? minutes * 60 : 0,
      preGameCountdown: minutes > 0 ? minutes * 60 : null,
      startNewRound: minutes > 0,
      isPlaying: false,
    });
  };

  // Helper to compute closeness to activePattern for 'auto_by_rule'
  const getCartelaRuleScore = useCallback(
    (card: CartelaCard): number => {
      const marked = getMarkedMatrix(card, calledBalls, autoDaub);
      let bestScore = 0;
      for (const v of activePattern.variations) {
        let required = 0;
        let matched = 0;
        for (let r = 0; r < 5; r++) {
          for (let c = 0; c < 5; c++) {
            if (v.grid[r][c]) {
              required++;
              if (marked[r][c]) matched++;
            }
          }
        }
        if (required === 0) continue;
        const missing = required - matched;
        const varScore =
          missing === 0
            ? 10000
            : Math.max(0, 1000 - missing * 100 + (matched / required) * 40);
        if (varScore > bestScore) {
          bestScore = varScore;
        }
      }
      return bestScore;
    },
    [calledBalls, autoDaub, activePattern]
  );

  // Sorted cartelas according to sortMode (including auto_by_rule, by_square, by_rect, by_cross, by_t)
  const sortedCartelas = useMemo(() => {
    if (sortMode === 'default') return cartelas;
    const copy = [...cartelas];
    copy.sort((a, b) => {
      if (sortMode === 'auto_by_rule') {
        const scoreA = getCartelaRuleScore(a);
        const scoreB = getCartelaRuleScore(b);
        if (scoreB !== scoreA) return scoreB - scoreA;
        const mA = getCartelaSortMetrics(a, calledBalls, autoDaub);
        const mB = getCartelaSortMetrics(b, calledBalls, autoDaub);
        if (mB.calledCount !== mA.calledCount) return mB.calledCount - mA.calledCount;
        return a.id - b.id;
      }
      if (sortMode === 'by_square') {
        const sqA = countCompletedSquares(getMarkedMatrix(a, calledBalls, autoDaub));
        const sqB = countCompletedSquares(getMarkedMatrix(b, calledBalls, autoDaub));
        if (sqB !== sqA) return sqB - sqA;
      }
      if (sortMode === 'by_rect') {
        const rA = countCompletedRectangles(getMarkedMatrix(a, calledBalls, autoDaub));
        const rB = countCompletedRectangles(getMarkedMatrix(b, calledBalls, autoDaub));
        if (rB !== rA) return rB - rA;
      }
      if (sortMode === 'by_cross') {
        const crA = countCompletedCrosses(getMarkedMatrix(a, calledBalls, autoDaub));
        const crB = countCompletedCrosses(getMarkedMatrix(b, calledBalls, autoDaub));
        if (crB !== crA) return crB - crA;
      }
      if (sortMode === 'by_t') {
        const tA = countCompletedTShapes(getMarkedMatrix(a, calledBalls, autoDaub));
        const tB = countCompletedTShapes(getMarkedMatrix(b, calledBalls, autoDaub));
        if (tB !== tA) return tB - tA;
      }
      const mA = getCartelaSortMetrics(a, calledBalls, autoDaub);
      const mB = getCartelaSortMetrics(b, calledBalls, autoDaub);
      if (sortMode === 'by_lines') return mB.lineScore - mA.lineScore;
      if (sortMode === 'by_called') return mB.calledCount - mA.calledCount;
      if (sortMode === 'by_squares') return mB.squareScore - mA.squareScore;
      return mB.calledCount - mA.calledCount;
    });
    return copy;
  }, [cartelas, calledBalls, autoDaub, sortMode, activePattern, getCartelaRuleScore]);

  return (
    <div className={`min-h-screen pb-24 ${isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-900'}`}>
      {/* Dedicated Liyu Bingo (ልዩ ቢንጎ) Top Sticky Header with Home & Settings (ቅንብር) */}
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-md px-3 sm:px-6 py-2.5 ${
          isDark
            ? 'bg-slate-900/95 border-emerald-500/30 text-slate-100'
            : 'bg-white/95 border-emerald-200 text-slate-900'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          {(() => {
            const hdr =
              language === 'en'
                ? {
                    home: 'Home',
                    title: 'Liyu Bingo',
                    rulesBadge: '38 Rules',
                    rules: 'Rules',
                    fair: 'Fair',
                    settings: 'Settings',
                  }
                : language === 'ti'
                ? {
                    home: 'መበገሲ',
                    title: 'ፍሉይ ቢንጎ',
                    rulesBadge: '38 ሕግታት',
                    rules: 'ሕግታት',
                    fair: 'ፍትሓዊ',
                    settings: 'ቅንብር',
                  }
                : language === 'om'
                ? {
                    home: 'Fuula Duraa',
                    title: 'Biingoo Addaa',
                    rulesBadge: 'Seera 38',
                    rules: 'Seerota',
                    fair: 'Haqa',
                    settings: "Qindaa'ina",
                  }
                : {
                    home: 'መነሻ',
                    title: 'ልዩ ቢንጎ',
                    rulesBadge: '38 ሕጎች',
                    rules: 'ሕጎች',
                    fair: 'ፍትሃዊ',
                    settings: 'ቅንብር',
                  };
            return (
              <>
                <div className="flex items-center gap-2 min-w-0">
                  {onBackToLobby && (
                    <button
                      type="button"
                      onClick={onBackToLobby}
                      className={`px-2.5 py-1.5 rounded-xl border text-xs font-extrabold flex items-center gap-1 cursor-pointer transition-all active:scale-95 shrink-0 ${
                        isDark
                          ? 'bg-slate-800/90 hover:bg-slate-700 border-slate-700 text-amber-400'
                          : 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-800'
                      }`}
                      title={hdr.home}
                    >
                      <Home className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">{hdr.home}</span>
                    </button>
                  )}
                  <div
                    onClick={() => setActiveTab('play')}
                    className="flex items-center gap-2 cursor-pointer select-none min-w-0"
                  >
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center font-black shadow-md shrink-0">
                      👑
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm sm:text-base font-black tracking-tight text-emerald-400 truncate">
                          {hdr.title}
                        </span>
                        <span className="px-1.5 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-black text-emerald-300 hidden sm:inline">
                          {hdr.rulesBadge}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => setIsProvablyFairModalOpen(true)}
                    className={`px-2 py-1 rounded-lg border text-[11px] font-extrabold flex items-center gap-1 cursor-pointer transition-colors ${
                      isDark
                        ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-400 hover:bg-emerald-900/50'
                        : 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100'
                    }`}
                    title={hdr.fair}
                  >
                    <Shield className="w-3.5 h-3.5" />
                    <span>{hdr.fair}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsSettingsModalOpen(true)}
                    className={`px-2.5 py-1 rounded-lg border text-[11px] font-extrabold flex items-center gap-1 cursor-pointer transition-colors ${
                      isDark
                        ? 'bg-amber-500/15 border-amber-500/40 text-amber-400 hover:bg-amber-500/25'
                        : 'bg-amber-50 border-amber-300 text-amber-800 hover:bg-amber-100'
                    }`}
                    title={hdr.settings}
                  >
                    <Sliders className="w-3.5 h-3.5" />
                    <span>{hdr.settings}</span>
                  </button>
                </div>
              </>
            );
          })()}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-2.5 sm:px-5 pt-2 space-y-3">
        {activeTab === 'home' && (
          <FreeGameScheduleView
            heroBanners={heroBanners}
            homeAdsEnabled={effectiveHomeAdsEnabled}
            activePatternId={activePatternId}
            language={language}
            isDark={isDark}
            onGoToPlay={() => setActiveTab('play')}
            onStartFastBingo={onSwitchToFastApp}
            onOpenRulesModal={() => setIsRulesModalOpen(true)}
            onTriggerFreeDemoGame={() => {
              setStakeAmount(0);
              setActiveTab('play');
            }}
          />
        )}

        {activeTab === 'play' && (
          <div className="space-y-3">
            {/* STICKY MASTER BOARD: pinned cleanly below Liyu Bingo header */}
            <div
              className={`sticky top-[52px] sm:top-[56px] z-30 pt-0.5 pb-1 shadow-lg transition-colors ${
                isDark ? 'bg-[#050B16] border-b border-slate-800/80' : 'bg-slate-100 border-b border-slate-200'
              }`}
            >
              <div className="max-w-2xl mx-auto w-full">
                <MasterBoard75
                  calledBalls={calledBalls}
                  activeBall={activeBall}
                  isPlaying={isPlaying}
                  isPaused={isPaused}
                  callSpeedSec={callSpeedSec}
                  isFastBingoMode={false}
                  voiceEnabled={voiceEnabled}
                  sfxEnabled={sfxEnabled}
                  autoDaub={autoDaub}
                  isSelectModeActive={false}
                  selectedCartelasCount={0}
                  isAdminMode={isAdminAuthenticated}
                  language={language}
                  isDark={isDark}
                  currentUserName={currentUser?.name}
                  adminRoomMessage={adminRoomMessage}
                  adminRoomMessageAt={adminRoomMessageAt}
                  gamePatternName={localizedPatternName}
                  gameMatchId={gameMatchId}
                  stakeAmount={stakeAmount}
                  prizeAmount={prizeAmount}
                  registeredCount={registeredCartelasCount}
                  heldCartelasCount={cartelas.length}
                  preGameCountdown={preGameCountdown}
                  isGameFinished={isRegularGameFinished}
                  winningCartelaIds={winnersList.map((w) => w.cartelaId)}
                  blockedCartelaIds={blockedCartelaIds}
                  bingoCountdown={bingoCountdown}
                  postGameResetCountdown={postGameResetCountdown}
                  onUpdateAdminRoomMessage={(msgText) => {
                    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                    setAdminRoomMessage(msgText);
                    setAdminRoomMessageAt(msgText ? nowTime : '');
                    dispatchServerRoomAction({
                      mode: 'regular',
                      action: 'set_admin_message',
                      adminMessage: msgText,
                      applyAllRooms: true,
                    });
                  }}
                  onInspectWinnerCartela={(cid) => {
                    const found = winnersList.find((w) => w.cartelaId === cid);
                    if (found) {
                      setInspectedWinner(found);
                    } else {
                      setInspectedWinner({
                        cartelaId: cid,
                        userName: 'Player',
                        prizeAmount,
                        winningCells: [],
                        lastBall: activeBall || (calledBalls.length > 0 ? calledBalls[calledBalls.length - 1] : 1),
                        calledBallsSnapshot: [...calledBalls],
                        patternTitle: activePattern.titleAm,
                        timestamp: new Date().toLocaleString(),
                      });
                    }
                  }}
                  onInspectBlockedCartela={(cid) => {
                    setInspectedBlockedId(cid);
                  }}
                  onOpenRulesModal={() => setIsRulesModalOpen(true)}
                  onToggleVoice={() => setVoiceEnabled(!voiceEnabled)}
                  onToggleSfx={() => setSfxEnabled(!sfxEnabled)}
                  onToggleAutoDaub={() => setAutoDaub(!autoDaub)}
                  onRefreshState={refreshRegularRoomState}
                  onChangeSpeed={handleChangeSpeed}
                  onTogglePause={handleTogglePause}
                  onDrawNextManual={handleDrawNextManual}
                  onResetGame={handleResetGame}
                />
              </div>
            </div>

            {/* ACTIVE ROUND WINNING CELEBRATION BANNER FOR REGULAR BINGO */}
            {winnersList.length > 0 && (
              <div className="relative overflow-hidden rounded-2xl border-2 border-amber-400 bg-gradient-to-r from-emerald-950 via-slate-900 to-amber-950 p-4 sm:p-5 text-white shadow-2xl space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-2">
                    <div className="p-3 sm:p-4 rounded-2xl bg-slate-950/85 border-2 border-amber-400/80 shadow-xl space-y-1">
                      <div className="text-[11px] sm:text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-2">
                        <Trophy className="w-4 h-4 text-amber-400 shrink-0" />
                        <span>
                          {language === 'ti'
                            ? '🏆 ተዓዋቲ ተጻዋታይ'
                            : language === 'om'
                            ? '🏆 Taphataa Moo’ate'
                            : language === 'en'
                            ? '🏆 Winner'
                            : '🏆 አሸናፊ ተጫዋች'}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/25 text-emerald-300 font-mono-tabular font-extrabold text-[11px] border border-emerald-500/40">
                          {t.cartela} {winnersList.map((w) => `#${w.cartelaId}`).join(', ')}
                        </span>
                      </div>

                      <div className="text-2xl sm:text-3xl font-black text-white tracking-wide truncate">
                        {winnersList[0].userName}
                      </div>

                      <div className="text-base sm:text-lg font-mono-tabular font-bold text-slate-300 flex items-center gap-2">
                        <span className="text-amber-400">📱</span>
                        <span className="tracking-widest text-slate-100 font-extrabold">
                          {formatWinnerPhone(winnersList[0].userPhone)}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-emerald-200 font-bold flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>
                        {language === 'ti' ? 'ሕጊ፦' : language === 'om' ? 'Seera:' : language === 'en' ? 'Rule:' : 'ሕግ፦'}{' '}
                        {winnersList[0].patternTitle} ·{' '}
                        {language === 'ti' ? 'ናይ መወዳእታ ኩዕሶ፦' : language === 'om' ? 'Kubbaa Dhumaa:' : language === 'en' ? 'Last Ball:' : 'የመጨረሻ ኳስ፦'}{' '}
                        <span className="px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 font-black font-mono-tabular">
                          {getLetterForBall(winnersList[0].lastBall)}-{winnersList[0].lastBall}
                        </span>
                      </span>
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <div className="text-right">
                      <div className="text-xs uppercase font-bold text-amber-300">
                        {t.derash}
                      </div>
                      <div className="text-2xl sm:text-3xl font-extrabold font-mono-tabular text-amber-400">
                        +{winnersList[0].prizeAmount.toFixed(2)} ETB
                      </div>
                    </div>
                    {bingoCountdown !== null && bingoCountdown > 0 ? (
                      <div className="px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-400/50 text-amber-300 font-mono-tabular text-xs font-bold animate-pulse">
                        {language === 'ti'
                          ? `ግዜ ቢንጎ ${bingoCountdown}s ተሪፉ...`
                          : language === 'om'
                          ? `Yeroon Biingoo ${bingoCountdown}s hafe...`
                          : language === 'en'
                          ? `Bingo claim window ${bingoCountdown}s...`
                          : `ቢንጎ የማለት ሰዓት ${bingoCountdown}s ይቀራል...`}
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center justify-end gap-2">
                        {postGameResetCountdown !== null && postGameResetCountdown > 0 && (
                          <div className="px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 font-mono-tabular text-xs font-bold">
                            {(() => {
                              const mins = Math.floor(postGameResetCountdown / 60);
                              const secs = postGameResetCountdown % 60;
                              const mmss = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
                              return language === 'ti'
                                ? `⏳ ሓድሽ ጸወታ ድሕሪ ${mmss} ክዳሎ እዩ`
                                : language === 'om'
                                ? `⏳ Taphni haaraan ${mmss} booda qophaaʼa`
                                : language === 'en'
                                ? `⏳ New game prepares in ${mmss}`
                                : `⏳ አዲስ ጨዋታ ከ ${mmss} በኋላ ይዘጋጃል`;
                            })()}
                          </div>
                        )}
                        {isAdminAuthenticated && (
                          <button
                            type="button"
                            onClick={handleResetGame}
                            className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer shadow-md"
                          >
                            <RotateCcw className="w-4 h-4" />
                            <span>
                              {language === 'ti'
                                ? 'ሓድሽ ዙር ጀምር'
                                : language === 'om'
                                ? 'Marsaa Haaraa Eegali'
                                : language === 'en'
                                ? 'Start New Round'
                                : 'አዲስ ዙር ጀምር'}
                            </span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {winnersList.length === 0 &&
              postGameResetCountdown !== null &&
              postGameResetCountdown > 0 && (
                <div className="rounded-2xl border border-emerald-500/40 bg-emerald-950/75 px-4 py-3 text-emerald-100 shadow-lg flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs sm:text-sm font-extrabold">
                    {(() => {
                      const mins = Math.floor(postGameResetCountdown / 60);
                      const secs = postGameResetCountdown % 60;
                      const mmss = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
                      return language === 'ti'
                        ? `⏳ ጸወታ ተዛዚሙ! ሓድሽ ጸወታ ድሕሪ ${mmss} ክዳሎ እዩ`
                        : language === 'om'
                        ? `⏳ Taphni xumurameera! Taphni haaraan ${mmss} booda qophaaʼa`
                        : language === 'en'
                        ? `⏳ Round ended! Preparing new game in ${mmss}`
                        : `⏳ ጨዋታው ተጠናቋል! አዲስ ጨዋታ ከ ${mmss} በኋላ ይዘጋጃል`;
                    })()}
                  </span>
                  {isAdminAuthenticated && (
                    <button
                      type="button"
                      onClick={handleResetGame}
                      className="px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>
                        {language === 'ti'
                          ? 'ሓድሽ ዙር ጀምር'
                          : language === 'om'
                          ? 'Marsaa Haaraa Eegali'
                          : language === 'en'
                          ? 'Start New Round'
                          : 'አዲስ ዙር ጀምር'}
                      </span>
                    </button>
                  )}
                </div>
              )}

            {/* CARTELA BONUS TIERS BANNER */}
            {!isPlaying && calledBalls.length === 0 && (
              <CartelaBonusBanner
                registeredCount={cartelas.filter((c) => c.isRegistered).length}
                stakeAmount={stakeAmount}
                language={language}
                isDark={isDark}
              />
            )}

            {/* Quick Layout Switcher + Compact Cartelas Container */}
            <div className="max-w-2xl mx-auto w-full space-y-2">
            <div className="flex items-center justify-between gap-2 px-1 py-0.5">
              <div className="flex items-center gap-2 flex-nowrap">
                <div className={`flex items-center p-0.5 rounded-xl border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-300'}`}>
                  <button
                    type="button"
                    onClick={() => setGridColumns(2)}
                    className={`p-1.5 sm:px-2.5 sm:py-1 rounded-lg text-xs font-black flex items-center justify-center transition-all cursor-pointer ${
                      gridColumns === 2
                        ? 'bg-blue-600 text-white shadow-xs'
                        : isDark
                        ? 'text-slate-400 hover:text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                    title={t.twoSideBySide}
                    aria-label={t.twoSideBySide}
                  >
                    <Columns2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setGridColumns(3)}
                    className={`p-1.5 sm:px-2.5 sm:py-1 rounded-lg text-xs font-black flex items-center justify-center transition-all cursor-pointer ${
                      gridColumns === 3
                        ? 'bg-blue-600 text-white shadow-xs'
                        : isDark
                        ? 'text-slate-400 hover:text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                    title={t.threeSideBySide}
                    aria-label={t.threeSideBySide}
                  >
                    <Columns3 className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setAutoDaub(!autoDaub)}
                  className={`px-2.5 py-1 rounded-xl text-xs font-black flex items-center gap-1.5 border transition-all cursor-pointer shadow-xs active:scale-95 whitespace-nowrap ${
                    autoDaub
                      ? 'bg-emerald-600 text-white border-emerald-500 shadow-emerald-500/20'
                      : isDark
                      ? 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                      : 'bg-white text-slate-600 border-slate-300 hover:text-slate-900'
                  }`}
                  title={t.autoDaub}
                >
                  <span className="font-mono-tabular font-black text-[10px] px-1 py-0.2 rounded bg-black/20">
                    Au
                  </span>
                  <span>{autoDaub ? t.onWord : t.offWord}</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setSortMode((prev) => (prev === 'auto_by_rule' ? 'default' : 'auto_by_rule'))
                  }
                  className={`px-2.5 py-1 rounded-xl text-xs font-black flex items-center gap-1.5 border transition-all cursor-pointer shadow-xs active:scale-95 whitespace-nowrap select-none ${
                    sortMode === 'auto_by_rule'
                      ? 'bg-amber-500/20 text-amber-300 border-amber-400/60 shadow-amber-500/10'
                      : isDark
                      ? 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                      : 'bg-white text-slate-600 border-slate-300 hover:text-slate-900'
                  }`}
                  title={t.sortingSection}
                >
                  <ArrowUpDown
                    className={`w-3.5 h-3.5 shrink-0 ${
                      sortMode === 'auto_by_rule' ? 'text-amber-400' : 'text-slate-400'
                    }`}
                  />
                  <span>
                    {language === 'ti'
                      ? sortMode === 'auto_by_rule'
                        ? `ኣሰራርዓ (${effectivePatternCode}) በሪሁ`
                        : `ኣሰራርዓ (${effectivePatternCode}) ጠፊኡ`
                      : language === 'om'
                      ? sortMode === 'auto_by_rule'
                        ? `Tartiiba (${effectivePatternCode}) Banaa`
                        : `Tartiiba (${effectivePatternCode}) Cufaa`
                      : language === 'en'
                      ? sortMode === 'auto_by_rule'
                        ? `Sort (${effectivePatternCode}) ON`
                        : `Sort (${effectivePatternCode}) OFF`
                      : sortMode === 'auto_by_rule'
                      ? `አደራደር (${effectivePatternCode}) በርቷል`
                      : `አደራደር (${effectivePatternCode}) ጠፍቷል`}
                  </span>
                </button>
              </div>

              <div className="flex items-center gap-2 flex-wrap justify-end">


                <div className="text-[11px] font-mono-tabular font-extrabold text-amber-400 shrink-0">
                  {cartelas.length} {t.cartela}
                </div>
              </div>
            </div>

            <div className={`grid ${gridColumns === 3 ? 'grid-cols-3 gap-1 sm:gap-2' : 'grid-cols-2 gap-1.5 sm:gap-2'}`}>
              {sortedCartelas.map((card) => {
                const winnerInfo = winnersList.find((w) => w.cartelaId === card.id);
                return (
                <CartelaCardView
                  key={card.id}
                  cartela={card}
                  shapeBadge={getPatternCodeBadge(
                    card,
                    calledBalls,
                    autoDaub,
                    effectivePatternCode,
                    activePatternId,
                    activePattern.variations
                  )}
                  calledBalls={calledBalls}
                  activeBall={activeBall}
                  autoDaub={autoDaub}
                  daubColor={daubColor}
                  language={language}
                  isDark={isDark}
                  isGameStarted={isPlaying || calledBalls.length > 0}
                  isGameFinished={isRegularGameFinished}
                  isWinner={Boolean(winnerInfo)}
                  winningCells={winnerInfo?.winningCells}
                  winningShapeGroups={winnerInfo?.winningShapeGroups}
                  isDimmedUnregistered={(isPlaying || calledBalls.length > 0) && !card.isRegistered}
                  isPostTwoMinutes={isPostTwoMinutes}
                  isCompact3Col={gridColumns === 3}
                  isCompactSize={true}
                  isSelected={selectedCartelaIds.includes(card.id)}
                  showSelectCheckbox={false}
                  onToggleSelect={() => {}}
                  onToggleRegister={handleToggleRegister}
                  onRemoveCartela={(cid) => {
                    if (isPlaying || calledBalls.length > 0) return;
                    setCartelas((prev) => prev.filter((c) => c.id !== cid));
                  }}
                  onToggleCellDaub={(cid, r, col) => {
                    if (r === 2 && col === 2) return;
                    if ((isPlaying || calledBalls.length > 0) && !card.isRegistered) return;
                    const tappedNum = card.numbers[r][col];
                    const nextVal = !card.manualMarks[r][col];
                    // "Regular bingo አንዱ ላይ ስነካ ሁሉም ጋር እንዲነካ"
                    // Mark/toggle tappedNum across ALL cartelas holding this number!
                    setCartelas((prev) =>
                      prev.map((c) => {
                        let containsNum = false;
                        const nextMarks = c.manualMarks.map((rowArr, rIdx) =>
                          rowArr.map((val, cIdx) => {
                            if (rIdx === 2 && cIdx === 2) return true;
                            if (c.numbers[rIdx][cIdx] === tappedNum) {
                              containsNum = true;
                              return nextVal;
                            }
                            return val;
                          })
                        );
                        return containsNum ? { ...c, manualMarks: nextMarks } : c;
                      })
                    );
                  }}
                  onClaimBingo={handleClaimBingo}
                />
              );
              })}
            </div>
            </div>

            {/* Pre-Game Locked SHA-256 Hash Footer */}
            <div
              className={`rounded-2xl border px-3 py-2.5 flex items-center justify-between gap-2 whitespace-nowrap overflow-hidden shadow-sm mt-3 ${
                isDark
                  ? 'bg-slate-900/95 border-emerald-500/40 text-slate-100'
                  : 'bg-emerald-50/70 border-emerald-300 text-slate-900'
              }`}
            >
              <span className="text-[11px] sm:text-xs font-extrabold text-emerald-400 flex items-center gap-1.5 shrink-0">
                <Shield className="w-4 h-4 shrink-0 text-emerald-400" />
                <span>
                  {language === 'ti'
                    ? `ቅድመ-ጸወታ ዝተዓጽወ SHA-256 ሃሽ፦ #${gameMatchId}`
                    : language === 'om'
                    ? `Haashii SHA-256 Taphaa Duraa: #${gameMatchId}`
                    : language === 'en'
                    ? `Pre-Game Locked SHA-256 Hash: #${gameMatchId}`
                    : `ቅድመ-ጨዋታ የተቆለፈ SHA-256 ሃሽ፦ #${gameMatchId}`}
                </span>
              </span>
              <div
                className={`flex-1 min-w-0 px-2.5 py-1 rounded-xl font-mono-tabular text-[11px] truncate border select-all ${
                  isDark
                    ? 'bg-slate-950 border-slate-800 text-emerald-300'
                    : 'bg-white border-emerald-200 text-emerald-900'
                }`}
                title={serverSha256Hash || roundFairData.sha256Hash}
              >
                {serverSha256Hash || roundFairData.sha256Hash}
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const hashToCopy = serverSha256Hash || roundFairData.sha256Hash;
                    if (typeof navigator !== 'undefined' && navigator.clipboard) {
                      navigator.clipboard.writeText(hashToCopy).catch(() => {});
                      setStatusNotice(
                        language === 'ti'
                          ? `✓ ናይ ዙር #${gameMatchId} SHA-256 ሃሽ ተቀዲሑ!`
                          : language === 'om'
                          ? `✓ Haashiin SHA-256 marsaa #${gameMatchId} garagalfameera!`
                          : language === 'en'
                          ? `✓ Round #${gameMatchId} SHA-256 hash copied!`
                          : `✓ የዙር #${gameMatchId} SHA-256 ሃሽ ተገልብጧል!`
                      );
                    }
                  }}
                  className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-extrabold cursor-pointer active:scale-95 transition-all shadow-sm"
                >
                  {t.copyBtn}
                </button>
                {(isRegularGameFinished || winnersList.length > 0 || gameFinishedAt !== null || (calledBalls.length >= 75 && !isPlaying)) && (
                  <button
                    type="button"
                    onClick={() => setIsProvablyFairModalOpen(true)}
                    className={`px-2.5 py-1 rounded-lg border text-[11px] font-extrabold cursor-pointer active:scale-95 transition-all shadow-sm ${
                      isDark
                        ? 'bg-slate-800 border-emerald-500/40 text-emerald-400 hover:bg-slate-700'
                        : 'bg-white border-emerald-300 text-emerald-800 hover:bg-emerald-100'
                    }`}
                  >
                    {t.verifyBtn}
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'wallet' && (
          <WalletView
            currentUser={currentUser}
            transactions={transactions}
            language={language}
            isDark={isDark}
            requireAdminApproval={requireDepositApproval}
            bankAccounts={bankAccounts}
            onSubmitDeposit={async (method, amount, refNumber, fullSms, bankMeta) => {
              const tempId = `tx-${Date.now()}`;
              const newTx: TransactionRecord = {
                id: tempId,
                userId: currentUser.id,
                userName: currentUser.name,
                userPhone: currentUser.phone,
                type: 'deposit',
                method,
                amount,
                referenceNumber: refNumber,
                fullSmsText: fullSms,
                ...(bankMeta?.bankAccountId ? { bankAccountId: bankMeta.bankAccountId } : {}),
                ...(bankMeta?.agentId ? { agentId: bankMeta.agentId, agentName: bankMeta.agentName } : {}),
                status: 'pending',
                timestamp: new Date().toLocaleString(),
              };
              setTransactions((prev) => [newTx, ...prev]);
              try {
                const r = await fetch(buildApiUrl('/api/transactions/submit'), {
                  method: 'POST',
                  credentials: 'include',
                  headers: {
                    'Content-Type': 'application/json',
                    ...getPlayerAuthHeaders(currentUser.phone),
                  },
                  body: JSON.stringify({
                    userId: currentUser.id,
                    userName: currentUser.name,
                    userPhone: currentUser.phone,
                    type: 'deposit',
                    method,
                    amount,
                    referenceNumber: refNumber,
                    fullSmsText: fullSms,
                    ...(bankMeta?.bankAccountId ? { bankAccountId: bankMeta.bankAccountId } : {}),
                    ...(bankMeta?.agentId ? { agentId: bankMeta.agentId, agentName: bankMeta.agentName } : {}),
                  }),
                });
                const data = await r.json();
                if (!data?.ok) {
                  setTransactions((prev) => prev.filter((t) => t.id !== tempId));
                  const errMsg =
                    data?.error || '❌ የተደገመ የክፍያ ደረሰኝ ተቀባይነት የለውም!';
                  setStatusNotice(errMsg);
                  return { ok: false, error: errMsg };
                }
                if (Array.isArray(data.transactions)) {
                  setTransactions((prev) => {
                    const seen = new Set<string>();
                    const merged: TransactionRecord[] = [];
                    for (const stx of data.transactions as TransactionRecord[]) {
                      if (!stx?.id || seen.has(stx.id)) continue;
                      seen.add(stx.id);
                      merged.push(stx);
                    }
                    for (const ltx of prev) {
                      if (!ltx?.id || ltx.id === tempId || seen.has(ltx.id)) continue;
                      seen.add(ltx.id);
                      merged.push(ltx);
                    }
                    return merged.slice(0, 600);
                  });
                }
                if (typeof data.balance === 'number' && !data.isPending) {
                  setUsers((prev) =>
                    prev.map((u, idx) =>
                      idx === 0
                        ? {
                            ...u,
                            balance: data.balance,
                            ...(typeof data.withdrawableBalance === 'number'
                              ? { withdrawableBalance: data.withdrawableBalance }
                              : {}),
                          }
                        : u
                    )
                  );
                  const okMsg = data.alreadyCredited
                    ? 'ℹ️ ይህ ክፍያ ቀድሞ ገቢ ተደርጓል!'
                    : `✅ ${data.transaction?.amount ?? amount} ETB ወደ ዋሌትዎ ገቢ ሆኗል!`;
                  setStatusNotice(okMsg);
                  return {
                    ok: true,
                    isPending: false,
                    alreadyCredited: Boolean(data.alreadyCredited),
                    message: okMsg,
                  };
                }
                const pendingMsg = `⏳ የ ${amount} ETB ገቢ ጥያቄዎ በመጠባበቅ ላይ ነው! ሲረጋገጥ ወዲያውኑ ወደ ዋሌትዎ ይገባል።`;
                setStatusNotice(pendingMsg);
                return { ok: true, isPending: true, message: pendingMsg };
              } catch {
                setTransactions((prev) => prev.filter((t) => t.id !== tempId));
                const netErr =
                  '⚠️ ከሰርቨር ጋር ግንኙነት አልተሳካም፤ እባክዎ ኢንተርኔትዎን አረጋግጠው እንደገና ይሞክሩ።';
                setStatusNotice(netErr);
                return { ok: false, error: netErr };
              }
            }}
            onSubmitWithdraw={async (method, amount, accountNumber, bankMeta) => {
              const txStatus: 'pending' | 'approved' = requireDepositApproval ? 'pending' : 'approved';
              const tempId = `tx-${Date.now()}`;
              const newTx: TransactionRecord = {
                id: tempId,
                userId: currentUser.id,
                userName: currentUser.name,
                userPhone: currentUser.phone,
                type: 'withdraw',
                method,
                amount,
                referenceNumber: accountNumber,
                ...(bankMeta?.bankAccountId ? { bankAccountId: bankMeta.bankAccountId } : {}),
                ...(bankMeta?.agentId ? { agentId: bankMeta.agentId, agentName: bankMeta.agentName } : {}),
                status: txStatus,
                timestamp: new Date().toLocaleString(),
              };
              setTransactions((prev) => [newTx, ...prev]);
              if (txStatus === 'approved') {
                setUsers((prev) =>
                  prev.map((u, idx) =>
                    idx === 0 ? { ...u, balance: Math.max(0, u.balance - amount) } : u
                  )
                );
              }
              try {
                const r = await fetch(buildApiUrl('/api/transactions/submit'), {
                  method: 'POST',
                  credentials: 'include',
                  headers: {
                    'Content-Type': 'application/json',
                    ...getPlayerAuthHeaders(currentUser.phone),
                  },
                  body: JSON.stringify({
                    userId: currentUser.id,
                    userName: currentUser.name,
                    userPhone: currentUser.phone,
                    type: 'withdraw',
                    method,
                    amount,
                    referenceNumber: accountNumber,
                    ...(bankMeta?.bankAccountId ? { bankAccountId: bankMeta.bankAccountId } : {}),
                    ...(bankMeta?.agentId ? { agentId: bankMeta.agentId, agentName: bankMeta.agentName } : {}),
                  }),
                });
                const data = await r.json();
                if (!data?.ok) {
                  setTransactions((prev) => prev.filter((t) => t.id !== tempId));
                  if (txStatus === 'approved') {
                    setUsers((prev) =>
                      prev.map((u, idx) => (idx === 0 ? { ...u, balance: u.balance + amount } : u))
                    );
                  }
                  const errMsg = data?.error || '❌ የወጪ ጥያቄው አልተሳካም!';
                  setStatusNotice(errMsg);
                  return { ok: false, error: errMsg };
                }
                if (Array.isArray(data.transactions)) {
                  setTransactions((prev) => {
                    const seen = new Set<string>();
                    const merged: TransactionRecord[] = [];
                    for (const stx of data.transactions as TransactionRecord[]) {
                      if (!stx?.id || seen.has(stx.id)) continue;
                      seen.add(stx.id);
                      merged.push(stx);
                    }
                    for (const ltx of prev) {
                      if (!ltx?.id || ltx.id === tempId || seen.has(ltx.id)) continue;
                      seen.add(ltx.id);
                      merged.push(ltx);
                    }
                    return merged.slice(0, 600);
                  });
                }
                if (typeof data.balance === 'number' || typeof data.withdrawableBalance === 'number') {
                  setUsers((prev) =>
                    prev.map((u, idx) =>
                      idx === 0
                        ? {
                            ...u,
                            ...(typeof data.balance === 'number' ? { balance: data.balance } : {}),
                            ...(typeof data.withdrawableBalance === 'number'
                              ? { withdrawableBalance: data.withdrawableBalance }
                              : {}),
                          }
                        : u
                    )
                  );
                }
                const serverIsPending =
                  typeof data.isPending === 'boolean' ? data.isPending : txStatus === 'pending';
                const okMsg = serverIsPending
                  ? `⏳ የ ${amount} ETB ወጪ ጥያቄዎ በመጠባበቅ ላይ ነው (Pending Approval)።`
                  : `✅ የ ${amount} ETB ወጪ ጥያቄዎ ተፈጽሟል!`;
                setStatusNotice(okMsg);
                return { ok: true, isPending: serverIsPending, message: okMsg };
              } catch {
                setTransactions((prev) => prev.filter((t) => t.id !== tempId));
                if (txStatus === 'approved') {
                  setUsers((prev) =>
                    prev.map((u, idx) => (idx === 0 ? { ...u, balance: u.balance + amount } : u))
                  );
                }
                const netErr =
                  '⚠️ ከሰርቨር ጋር ግንኙነት አልተሳካም፤ እባክዎ ኢንተርኔትዎን አረጋግጠው እንደገና ይሞክሩ።';
                setStatusNotice(netErr);
                return { ok: false, error: netErr };
              }
            }}
            onSubmitTransfer={(recipientPhone, amount) => {
              fetch(buildApiUrl('/api/transactions/submit'), {
                method: 'POST',
                credentials: 'include',
                headers: {
                  'Content-Type': 'application/json',
                  ...getPlayerAuthHeaders(currentUser.phone),
                },
                body: JSON.stringify({
                  userId: currentUser.id,
                  userName: currentUser.name,
                  userPhone: currentUser.phone,
                  type: 'transfer',
                  method: 'Wallet',
                  amount,
                  recipientPhone,
                }),
              })
                .then((r) => r.json())
                .then((data) => {
                  if (data?.ok && typeof data.balance === 'number') {
                    setUsers((prev) =>
                      prev.map((u, idx) => (idx === 0 ? { ...u, balance: data.balance } : u))
                    );
                  }
                })
                .catch(() => {});
            }}
          />
        )}

        {activeTab === 'history' && (
          <GameHistoryView
            history={gameHistory}
            language={language}
            isDark={isDark}
            currentUserName={currentUser?.name}
            currentUserPhone={currentUser?.phone}
            onRefreshHistory={refreshRegularRoomState}
            onInspectWinnerCartela={(w) => setInspectedWinner(w)}
          />
        )}

        {activeTab === 'leaderboard' && (
          <LeaderboardView
            users={users}
            history={gameHistory}
            currentUserPhone={currentUser?.phone}
            language={language}
            isDark={isDark}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileAndSettingsView
            currentUser={currentUser}
            language={language}
            isDark={isDark}
            daubColor={daubColor}
            accentColor={accentColor}
            notificationPref={notificationPref}
            onChangeLanguage={onChangeLanguage}
            onToggleTheme={() => setIsDark(!isDark)}
            onChangeDaubColor={setDaubColor}
            onChangeAccentColor={setAccentColor}
            onChangeNotificationPref={setNotificationPref}
            onInviteFriendReward={() => {}}
            onUpdatePassword={() => {}}
            onSignOut={() => {
              try {
                localStorage.setItem('ezi_phone_registered_v2', 'false');
                localStorage.removeItem('ezi_player_auth_session');
                localStorage.removeItem('ezi_admin_authenticated_v2');
                sessionStorage.removeItem('ezi_admin_session_v3');
              } catch {}
              clearAdminSession();
              clearSignedAccountToken();
              fetch(buildApiUrl('/api/auth/logout'), { method: 'POST', credentials: 'include' }).catch(() => {});
              setIsAdminAuthenticated(false);
              if (onLogout) onLogout();
            }}
            onOpenGameHistory={() => setActiveTab('history')}
            onOpenAdminLogin={() => {
              if (onOpenAdminPortal) {
                onOpenAdminPortal();
              } else {
                setActiveTab('admin');
              }
            }}
          />
        )}

        {activeTab === 'admin' && (
          <div className="space-y-3">
            {onSwitchToFastApp && (
              <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black text-amber-400">
                    {language === 'ti'
                      ? '🛡️ ፍሉይ ቢንጎ ኣድሚን'
                      : language === 'om'
                      ? '🛡️ Bulchaa Biingoo Addaa'
                      : language === 'en'
                      ? '🛡️ Special Bingo Admin'
                      : '🛡️ ልዩ ቢንጎ Admin'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onSwitchToFastApp}
                  className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-black text-xs hover:from-amber-400 hover:to-amber-500 transition-all cursor-pointer shadow-sm flex items-center gap-1.5"
                >
                  <Zap className="w-3.5 h-3.5 fill-slate-950" />
                  <span>
                    {language === 'ti'
                      ? 'ናብ Fast Bingo ኣድሚን ቀይር ➔'
                      : language === 'om'
                      ? 'Gara Fast Bingo Admin jijjiiri ➔'
                      : language === 'en'
                      ? 'Switch to Fast Bingo Admin ➔'
                      : 'ወደ Fast Bingo Admin ቀይር ➔'}
                  </span>
                </button>
              </div>
            )}
            <AdminPanelView
            isAdminAuthenticated={isAdminAuthenticated}
            language={language}
            onChangeLanguage={onChangeLanguage}
            onManualApproveWinner={handleManualApproveWinner}
            pendingVerificationCartelas={pendingVerificationCartelas}
            onApprovePendingClaim={handleApprovePendingClaim}
            onRejectPendingClaim={handleRejectPendingClaim}
            onAdminLoginSuccess={() => setIsAdminAuthenticated(true)}
            onAdminLogout={() => {
              clearAdminSession();
              setIsAdminAuthenticated(false);
              setActiveTab('play');
            }}
            onOpenAll16RulesModal={() => setIsRulesModalOpen(true)}
            isFastMode={false}
            activePatternId={activePatternId}
            onUpdateGameSettings={(stake, prize, patternId, regMinutes, startNewRound = true) => {
              if (typeof stake === 'number' && stake >= 0) {
                setStakeAmount(stake);
              }
              if (typeof prize === 'number' && prize > 0) {
                setCustomPrizeAmount(prize);
              }
              if (patternId !== undefined) {
                setActivePatternId(patternId);
                const nextCode = getRuleShortCode(patternId, null);
                setActivePatternCode(nextCode);
                try {
                  localStorage.setItem('sun_regular_active_pattern_id', String(patternId));
                  localStorage.setItem('sun_active_pattern_code', nextCode);
                } catch {}
                setIsPatternExplicitlySelected(true);
                setIsPostTwoMinutes(false);
              }
              const totalSecs = typeof regMinutes === 'number' && regMinutes > 0 ? Math.round(regMinutes * 60) : null;
              const shouldResetLocalForNewRound =
                totalSecs !== null && (startNewRound || isPlaying || calledBalls.length > 0 || winnersList.length > 0 || preGameCountdown === null);
              if (shouldResetLocalForNewRound && totalSecs !== null) {
                localUnregisteredIdsRef.current.clear();
                pendingLockIdsRef.current.clear();
                setPreGameCountdown(totalSecs);
                setRegistrationMinutes(regMinutes);
                setIsPlaying(false);
                setIsPaused(false);
                setCalledBalls([]);
                setActiveBall(null);
                setWinnersList([]);
                setBlockedCartelaIds([]);
                setBlockedReasonsMap({});
                setVerificationFailure(null);
                setPendingVerificationCartelas([]);
                setSelectedCartelaIds([]);
                setInspectedWinner(null);
                setGameFinishedAt(null);
                setBingoCountdown(null);
                setCartelas((prev) =>
                  prev
                    .filter((c) => !c.isBonus)
                    .map((c) => ({
                      ...c,
                      isRegistered: false,
                      isBlocked: false,
                      manualMarks: createEmptyManualMarks(),
                    }))
                );
                hasTriggered30sAlarmRef.current = false;
                setStatusNotice(
                  language === 'ti'
                    ? `⏱️ ናይ ${regMinutes} ደቒቕ መመዝገቢ ሰዓት ተጀሚሩ! በጃኹም ካርቴላኹም ኣመዝግቡ።`
                    : language === 'om'
                    ? `⏱️ Yeroon galmee daqiiqaa ${regMinutes} eegaleera! Maaloo kaartelaa keessan galmeessaa.`
                    : language === 'en'
                    ? `⏱️ ${regMinutes}-minute registration timer started! Please register your cartelas.`
                    : `⏱️ የ ${regMinutes} ደቂቃ የምዝገባ ሰዓት ተጀምሯል! እባክዎ ካርቴላዎን ያስመዝግቡ።`
                );
              }
              dispatchServerRoomAction({
                mode: 'regular',
                action: 'update_settings',
                stakeAmount: stake,
                prizeAmount: prize,
                activePatternId: patternId,
                activePatternCode:
                  patternId !== undefined ? getRuleShortCode(patternId, null) : undefined,
                countdownSeconds:
                  shouldResetLocalForNewRound && totalSecs !== null ? totalSecs : undefined,
                preGameCountdown:
                  shouldResetLocalForNewRound && totalSecs !== null ? totalSecs : undefined,
                startNewRound: shouldResetLocalForNewRound ? true : startNewRound,
                isPlaying: false,
              });
            }}
            stakeAmount={stakeAmount}
            prizeAmount={prizeAmount}
            blockedCartelaIds={blockedCartelaIds}
            totalCartelasCount={cartelas.length}
            registeredCartelasCount={registeredCartelasCount}
            isPlaying={isPlaying}
            isPaused={isPaused}
            callSpeedSec={callSpeedSec}
            onChangeSpeed={handleChangeSpeed}
            onTogglePause={handleTogglePause}
            onDrawNextManual={handleDrawNextManual}
            onResetGame={handleResetGame}
            heroBanners={heroBanners}
            bankAccounts={bankAccounts}
            onAddHeroBanner={(b) => {
              if (externalOnAddHeroBanner) {
                externalOnAddHeroBanner(b);
                return;
              }
              setHeroBanners((prev) => {
                const next = [{ ...b, id: `hb-${Date.now()}` }, ...prev];
                fetch(buildApiUrl('/api/home-ads'), {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
                  body: JSON.stringify({ heroBanners: next }),
                }).catch(() => {});
                return next;
              });
            }}
            onUpdateHeroBanner={(b) => {
              if (externalOnUpdateHeroBanner) {
                externalOnUpdateHeroBanner(b);
                return;
              }
              setHeroBanners((prev) => {
                const next = prev.map((x) => (x.id === b.id ? b : x));
                fetch(buildApiUrl('/api/home-ads'), {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
                  body: JSON.stringify({ heroBanners: next }),
                }).catch(() => {});
                return next;
              });
            }}
            onRemoveHeroBanner={(id) => {
              if (externalOnRemoveHeroBanner) {
                externalOnRemoveHeroBanner(id);
                return;
              }
              setHeroBanners((prev) => {
                const next = prev.filter((x) => x.id !== id);
                fetch(buildApiUrl('/api/home-ads'), {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
                  body: JSON.stringify({ heroBanners: next }),
                }).catch(() => {});
                return next;
              });
            }}
            onAddBankAccount={(acc) => {
              if (externalOnAddBankAccount) {
                externalOnAddBankAccount(acc);
              } else {
                setBankAccounts((prev) => {
                  const next = [...prev, acc];
                  try {
                    localStorage.setItem('ezi_bank_accounts_v2', JSON.stringify(next));
                  } catch {}
                  fetch(buildApiUrl('/api/bank-accounts'), {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
                    body: JSON.stringify({ bankAccounts: next }),
                  })
                    .then((r) => r.json())
                    .then((d) => {
                      if (d?.ok && Array.isArray(d.bankAccounts)) {
                        setBankAccounts(d.bankAccounts);
                      }
                    })
                    .catch(() => {});
                  return next;
                });
              }
            }}
            onUpdateBankAccount={(acc) => {
              if (externalOnUpdateBankAccount) {
                externalOnUpdateBankAccount(acc);
              } else {
                setBankAccounts((prev) => {
                  const next = prev.map((x) => (x.id === acc.id ? acc : x));
                  try {
                    localStorage.setItem('ezi_bank_accounts_v2', JSON.stringify(next));
                  } catch {}
                  fetch(buildApiUrl('/api/bank-accounts'), {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
                    body: JSON.stringify({ bankAccounts: next }),
                  })
                    .then((r) => r.json())
                    .then((d) => {
                      if (d?.ok && Array.isArray(d.bankAccounts)) {
                        setBankAccounts(d.bankAccounts);
                      }
                    })
                    .catch(() => {});
                  return next;
                });
              }
            }}
            onRemoveBankAccount={(id) => {
              if (externalOnRemoveBankAccount) {
                externalOnRemoveBankAccount(id);
              } else {
                setBankAccounts((prev) => {
                  const next = prev.filter((x) => x.id !== id);
                  try {
                    localStorage.setItem('ezi_bank_accounts_v2', JSON.stringify(next));
                  } catch {}
                  fetch(buildApiUrl('/api/bank-accounts'), {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
                    body: JSON.stringify({ bankAccounts: next }),
                  })
                    .then((r) => r.json())
                    .then((d) => {
                      if (d?.ok && Array.isArray(d.bankAccounts)) {
                        setBankAccounts(d.bankAccounts);
                      }
                    })
                    .catch(() => {});
                  return next;
                });
              }
            }}
            users={users}
            transactions={transactions}
            gameHistory={gameHistory}
            isDark={isDark}
            requireDepositApproval={requireDepositApproval}
            onToggleRequireDepositApproval={(nextState) => {
              setRequireDepositApproval(nextState);
              fetch(buildApiUrl('/api/admin/update-pin'), {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
                body: JSON.stringify({ requireDepositApproval: nextState }),
              }).catch(() => {});
            }}
            bonusCartelasForOver20={bonusCartelasForOver20}
            onUpdateBonusCartelasForOver20={setBonusCartelasForOver20}
            onRefreshLiveState={refreshRegularRoomState}
            onStartRegistrationCountdown={(secs) => {
              setPreGameCountdown(secs);
              dispatchServerRoomAction({
                mode: 'regular',
                action: 'start_countdown',
                countdownSeconds: secs,
              });
            }}
            onBlockCartelaId={(id) => {
              setBlockedCartelaIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
              dispatchServerRoomAction({
                mode: 'regular',
                action: 'block_cartela',
                cartelaId: id,
              });
            }}
            onUnblockCartelaId={(id) => {
              setBlockedCartelaIds((prev) => prev.filter((x) => x !== id));
              dispatchServerRoomAction({
                mode: 'regular',
                action: 'unblock_cartela',
                cartelaId: id,
              });
            }}
            onAdjustUserBalance={(uid, delta, phone) => {
              setUsers((prev) =>
                prev.map((u) => {
                  if (u.id === uid || (phone && u.phone === phone)) {
                    const nextBal = Math.max(0, Number((u.balance + delta).toFixed(2)));
                    fetch(buildApiUrl('/api/admin/users/upsert'), {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
                      body: JSON.stringify({
                        phone: u.phone,
                        name: u.name,
                        balance: nextBal,
                        bonusBalance: u.bonusBalance,
                        isBlocked: u.isBlocked,
                      }),
                    }).catch(() => {});
                    return { ...u, balance: nextBal };
                  }
                  return u;
                })
              );
            }}
            onToggleUserBlock={(uid, phone) => {
              setUsers((prev) =>
                prev.map((u) => {
                  if (u.id === uid || (phone && u.phone === phone)) {
                    const nextBlocked = !u.isBlocked;
                    fetch(buildApiUrl('/api/admin/users/upsert'), {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
                      body: JSON.stringify({
                        phone: u.phone,
                        name: u.name,
                        balance: u.balance,
                        bonusBalance: u.bonusBalance,
                        isBlocked: nextBlocked,
                      }),
                    }).catch(() => {});
                    return { ...u, isBlocked: nextBlocked };
                  }
                  return u;
                })
              );
            }}
            onApproveRejectTransaction={(txId, status) => {
              const targetTx = transactions.find((t) => t.id === txId);
              setTransactions((prev) =>
                prev.map((tx) => (tx.id === txId ? { ...tx, status } : tx))
              );
              if (targetTx && targetTx.status === 'pending' && status === 'approved') {
                setUsers((prev) =>
                  prev.map((u) => {
                    if (u.id === targetTx.userId || u.phone === targetTx.userPhone) {
                      const delta =
                        targetTx.type === 'deposit' ? targetTx.amount : -targetTx.amount;
                      return { ...u, balance: Math.max(0, u.balance + delta) };
                    }
                    return u;
                  })
                );
              }
              fetch(buildApiUrl('/api/transactions/approve'), {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
                body: JSON.stringify({
                  txId,
                  status,
                  referenceNumber: targetTx?.referenceNumber,
                  userPhone: targetTx?.userPhone,
                }),
              }).catch(() => {});
            }}
          />
          </div>
        )}
      </main>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-800 bg-slate-900/95 backdrop-blur-md text-slate-400">
        <div className="max-w-xl mx-auto grid grid-cols-5 items-center h-16">
          <button
            onClick={() => setActiveTab('play')}
            className={`flex flex-col items-center justify-center h-full cursor-pointer ${
              activeTab === 'play' ? 'text-emerald-400 font-extrabold' : ''
            }`}
          >
            <Gamepad2 className="w-5 h-5" />
            <span className="text-[10px] mt-1">{t.game}</span>
          </button>
          <button
            onClick={() => setActiveTab('leaderboard')}
            className={`flex flex-col items-center justify-center h-full cursor-pointer ${
              activeTab === 'leaderboard' ? 'text-emerald-400 font-extrabold' : ''
            }`}
          >
            <Trophy className="w-5 h-5" />
            <span className="text-[10px] mt-1">{t.leaderboard}</span>
          </button>
          <button
            onClick={() => setActiveTab('wallet')}
            className={`flex flex-col items-center justify-center h-full cursor-pointer ${
              activeTab === 'wallet' ? 'text-emerald-400 font-extrabold' : ''
            }`}
          >
            <Wallet className="w-5 h-5" />
            <span className="text-[10px] mt-1">{t.wallet}</span>
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`flex flex-col items-center justify-center h-full cursor-pointer ${
              activeTab === 'history' ? 'text-emerald-400 font-extrabold' : ''
            }`}
          >
            <History className="w-5 h-5" />
            <span className="text-[10px] mt-1">{t.gameHistory}</span>
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex flex-col items-center justify-center h-full cursor-pointer ${
              activeTab === 'profile' ? 'text-emerald-400 font-extrabold' : ''
            }`}
          >
            <User className="w-5 h-5" />
            <span className="text-[10px] mt-1">{t.profile}</span>
          </button>
        </div>
      </nav>

      {/* FLOATING "+" BUTTON FOR ADDING CARTELAS */}
      {activeTab === 'play' && !isPlaying && calledBalls.length === 0 && winnersList.length === 0 && (
        <button
          type="button"
          onClick={() => setIsSelectorModalOpen(true)}
          className="fixed bottom-20 right-4 sm:right-6 z-50 w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-black shadow-[0_10px_25px_rgba(245,158,11,0.6)] border-2 border-white cursor-pointer active:scale-90 hover:scale-105 transition-all flex items-center justify-center"
          title={t.addCartelaBtn || 'ካርቴላ ጨምር'}
          aria-label={t.addCartelaBtn || 'ካርቴላ ጨምር'}
        >
          <Plus className="w-8 h-8 stroke-[3]" />
        </button>
      )}

      {/* Cartela Selector Modal for 1 to 70,000 Cartelas */}
      <CartelaSelectorModal
        isOpen={isSelectorModalOpen}
        onClose={() => setIsSelectorModalOpen(false)}
        currentCount={cartelas.length}
        maxCartelas={stakeAmount === 0 ? 10 : 30}
        maxPoolId={REGULAR_MAX_POOL_CARTELAS}
        blockedCartelaIds={blockedCartelaIds}
        otherLockedCartelaIds={otherPlayersLockedCartelas.map((o) => o.cartelaId)}
        existingCartelaIds={cartelas.map((c) => c.id)}
        bonusCartelasForOver20={bonusCartelasForOver20}
        language={language}
        isDark={isDark}
        onAddBatchCartelas={handleAddBatchCartelas}
        onAddSpecificCartela={handleAddSpecificCartela}
      />

      <RulesAndPatternsModal
        isOpen={isRulesModalOpen}
        onClose={() => setIsRulesModalOpen(false)}
        activePatternId={activePatternId}
        isAdminAuthenticated={isAdminAuthenticated}
        onSelectPattern={handleSelectPattern}
        registrationMinutes={registrationMinutes}
        onSetRegistrationMinutes={handleSetRegistrationMinutes}
        language={language}
        isDark={isDark}
      />

      {/* Winner Cartela Details Inspector Modal */}
      <WinnerCartelaInspectorModal
        winner={inspectedWinner}
        roundId={gameMatchId}
        preGameHash={serverSha256Hash || roundFairData.sha256Hash}
        countdownSeconds={bingoCountdown}
        language={language}
        onOpenVerifyModal={() => setIsProvablyFairModalOpen(true)}
        onClose={() => setInspectedWinner(null)}
        isDark={isDark}
      />

      {/* Blocked Cartela Details Inspector Modal */}
      <BlockedCartelaInspectorModal
        isOpen={inspectedBlockedId !== null}
        cartelaId={inspectedBlockedId}
        reason={
          inspectedBlockedId
            ? blockedReasonsMap[inspectedBlockedId] || undefined
            : null
        }
        calledBalls={calledBalls}
        language={language}
        onClose={() => setInspectedBlockedId(null)}
        isDark={isDark}
      />

      {/* Provably Fair SHA-256 Verification Modal */}
      <ProvablyFairModal
        isOpen={isProvablyFairModalOpen}
        onClose={() => setIsProvablyFairModalOpen(false)}
        isDark={isDark}
        language={language}
        roundId={gameMatchId}
        isPlaying={isPlaying}
        calledBalls={calledBalls}
        hasWinnerOrEnded={isRegularGameFinished}
        clientSeed={roundFairData.clientSeed}
        onChangeClientSeed={() => {}}
        roundFairData={roundFairData}
        history={gameHistory}
      />

      <GameSettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        isDark={isDark}
        totalCartelas={cartelas.length}
        selectedCartelaIds={selectedCartelaIds}
        stakeAmount={stakeAmount}
        roundId={gameMatchId}
        prizeAmount={prizeAmount}
        activePlayersCount={activePlayersCartelasCount}
        calledBallsCount={calledBalls.length}
        sortMode={sortMode}
        gridColumns={gridColumns}
        autoDaub={autoDaub}
        voiceEnabled={voiceEnabled}
        sfxEnabled={sfxEnabled}
        voiceGender={voiceGender}
        onChangeVoiceGender={handleToggleVoiceGender}
        vibrationEnabled={vibrationEnabled}
        onToggleVibration={handleToggleVibration}
        language={language}
        showFullCartelasSection={showFullCartelasSection}
        unregisteredWhenStartedMode={unregisteredWhenStartedMode}
        onChangeUnregisteredWhenStartedMode={setUnregisteredWhenStartedMode}
        onChangeLanguage={onChangeLanguage}
        onToggleShowFullCartelas={() => setShowFullCartelasSection(!showFullCartelasSection)}
        onRegisterAll={() => {
          if (isPlaying || calledBalls.length > 0 || winnersList.length > 0) return;
          setCartelas((prev) => {
            const otherSet = new Set(otherPlayersLockedCartelas.map((o) => o.cartelaId));
            const eligible = prev.filter((c) => !otherSet.has(c.id));
            if (stakeAmount > 0 && currentUser) {
              const nonBonusCount = eligible.filter((c) => !c.isBonus).length;
              const bonusCount = getCartelaBonusCount(nonBonusCount);
              const requiredTotal = Number((Math.max(0, nonBonusCount - bonusCount) * stakeAmount).toFixed(2));
              if (Number(currentUser.balance ?? 0) + 0.01 < Number(requiredTotal)) {
                soundFX.playErrorBuzzer();
                setStatusNotice(
                  language === 'ti'
                    ? `እኹል ቀሪ ሒሳብ የብልኩምን! ንምምዝጋብ ${requiredTotal} ETB የድሊ።`
                    : language === 'om'
                    ? `Hafteen gahaan hin jiru! Galmeessuuf ${requiredTotal} ETB barbaachisa.`
                    : language === 'en'
                    ? `Insufficient balance! ${requiredTotal} ETB is required to register.`
                    : `በቂ ቀሪ ሂሳብ የለዎትም! ለማስመዝገብ ${requiredTotal} ETB ያስፈልጋል።`
                );
                return prev;
              }
            }
            eligible.forEach((c) => {
              if (!c.isRegistered) {
                localUnregisteredIdsRef.current.delete(c.id);
                lockOrUnlockRegularCartela(c.id, 'lock');
              }
            });
            const allReg = eligible.map((c) => ({ ...c, isRegistered: true }));
            return applyBonusIfApplicable(allReg);
          });
        }}
        onOpenFastBingoApp={onSwitchToFastApp}
        onOpenAdminLogin={() => {
          setIsSettingsModalOpen(false);
          setActiveTab('admin');
        }}
        onSelectAllCartelas={() => setSelectedCartelaIds(cartelas.map((c) => c.id))}
        onClearSelection={() => setSelectedCartelaIds([])}
        onRegisterSelected={() => {}}
        onDeleteSelected={() => {}}
        onChangeSortMode={setSortMode}
        onChangeGridColumns={setGridColumns}
        onToggleAutoDaub={() => setAutoDaub(!autoDaub)}
        onToggleVoice={() => setVoiceEnabled(!voiceEnabled)}
        onToggleSfx={() => setSfxEnabled(!sfxEnabled)}
        onOpenPatternVisualizer={() => {
          setIsSettingsModalOpen(false);
          setIsRulesModalOpen(true);
        }}
        activePatternCode={effectivePatternCode}
        onResetMarks={() => {
          setCartelas((prev) =>
            prev.map((c) => ({
              ...c,
              manualMarks: Array.from({ length: 5 }, (_, r) =>
                Array.from({ length: 5 }, (__, col) => r === 2 && col === 2)
              ),
            }))
          );
          soundFX.playClick();
        }}
      />
    </div>
  );
};

export default RegularBingoStandaloneApp;
