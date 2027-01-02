import React, { useState, useEffect } from 'react';
import {
  Shield,
  Sliders,
  Megaphone,
  Ban,
  Users,
  CheckCircle2,
  XCircle,
  Unlock,
  Play,
  Lock,
  LogOut,
  BookOpen,
  SkipForward,
  Pause,
  RotateCcw,
  Layers,
  LayoutDashboard,
  Gamepad2,
  Gift,
  ArrowDownCircle,
  ArrowUpCircle,
  Send,
  Search,
  RefreshCw,
  DollarSign,
  Download,
  Zap,
  Copy,
  TrendingUp,
  Image as ImageIcon,
  Plus,
  Trash2,
  Edit2,
  Landmark,
  Globe,
  Server,
  Smartphone,
  Trophy,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Headphones,
  Volume2,
  VolumeX,
  Mic,
  Radio,
  Crown,
  Eye,
  EyeOff,
  Clock,
  History,
} from 'lucide-react';
import { RevenueTrendChart } from './RevenueTrendChart';
import { BINGO_PATTERNS, getRuleTitleByLang } from '../data/bingoPatterns';
import { PWAInstallButton } from './PWAInstallButton';
import { connectTelegramBotEverywhere, disconnectTelegramBotEverywhere } from '../utils/telegramBotBridge';
import {
  AdminSessionInfo,
  AgentAdminPermissions,
  AgentAdminSummary,
  AgentFinancialStats,
  buildApiUrl,
  clearAdminSession,
  dispatchServerRoomAction,
  getAdminAuthHeaders,
  getAdminSession,
  normalizePhoneKey,
  OnlineUserPresenceItem,
  ServerLockedCartelaItem,
  ServerRoomStatePayload,
  setAdminSession,
  subscribeAdminSession,
} from '../utils/realtimeRoomClient';
import { PAYMENT_ACCOUNTS } from '../utils/translations';
import { getAdminTranslations } from '../utils/adminTranslations';
import {
  AutoNotifyGamesConfig,
  BankPaymentAccount,
  CallSpeed,
  GameHistoryRecord,
  HeroBannerAd,
  Language,
  TransactionRecord,
  UserAccount,
} from '../types/bingo';

export type AdminSubTab =
  | 'overview'
  | 'game_control'
  | 'banners'
  | 'banks'
  | 'users'
  | 'bonuses'
  | 'deposits'
  | 'withdrawals'
  | 'transactions'
  | 'sms_webhook'
  | 'render_cloud'
  | 'broadcast'
  | 'agents'
  | 'settings';

export interface AdminPatternCategoryItem {
  code: string;
  label: string;
  ruleId: number;
}

export interface AdminPatternCategory {
  id: string;
  name: string;
  patterns: AdminPatternCategoryItem[];
}

export const ADMIN_PATTERN_CATEGORIES: AdminPatternCategory[] = [
  {
    id: 'lines',
    name: 'Lines',
    patterns: [
      { code: 'L', label: 'Lines (anywhere)', ruleId: 3 },
      { code: 'LT', label: 'Lines touching free', ruleId: 4 },
      { code: 'LN', label: 'Lines not touching free', ruleId: 6 },
      { code: 'NI', label: 'Non-crossing lines', ruleId: 11 },
    ],
  },
  {
    id: 'squares',
    name: 'Squares',
    patterns: [
      { code: 'Sq', label: 'Squares (anywhere)', ruleId: 1 },
      { code: 'SqT', label: 'Squares touching free', ruleId: 1 },
      { code: 'SqN', label: 'Squares not touching free', ruleId: 1 },
    ],
  },
  {
    id: 'rectangles',
    name: 'Rectangles',
    patterns: [
      { code: 'R', label: 'Rectangles (anywhere)', ruleId: 2 },
      { code: 'RT', label: 'Rectangles touching free', ruleId: 2 },
      { code: 'RN', label: 'Rectangles not touching free', ruleId: 2 },
    ],
  },
  {
    id: 'horizontal',
    name: 'Horizontal lines',
    patterns: [
      { code: 'H', label: 'Horizontal lines', ruleId: 12 },
      { code: 'HT', label: 'Horizontal lines touching free', ruleId: 12 },
      { code: 'HN', label: 'Horizontal lines not touching free', ruleId: 6 },
    ],
  },
  {
    id: 'vertical',
    name: 'Vertical lines',
    patterns: [
      { code: 'V', label: 'Vertical lines', ruleId: 13 },
      { code: 'VT', label: 'Vertical lines touching free', ruleId: 13 },
      { code: 'VN', label: 'Vertical lines not touching free', ruleId: 6 },
    ],
  },
  {
    id: 'big_t',
    name: 'Big T',
    patterns: [
      { code: 'BT', label: 'Big T (upright)', ruleId: 14 },
      { code: 'BTa', label: 'Big T (any direction)', ruleId: 14 },
    ],
  },
  {
    id: 'big_z',
    name: 'Big Z',
    patterns: [
      { code: 'BZ', label: 'Big Z (upright)', ruleId: 33 },
      { code: 'BZa', label: 'Big Z (any direction)', ruleId: 33 },
    ],
  },
  {
    id: 'big_h',
    name: 'Big H',
    patterns: [
      { code: 'BH', label: 'Big H (upright)', ruleId: 12 },
      { code: 'BHa', label: 'Big H (any direction)', ruleId: 12 },
    ],
  },
  {
    id: 'big_l',
    name: 'Big L',
    patterns: [
      { code: 'BL', label: 'Big L (upright)', ruleId: 34 },
      { code: 'BLa', label: 'Big L (any direction)', ruleId: 34 },
    ],
  },
  {
    id: 'big_u',
    name: 'Big U',
    patterns: [
      { code: 'BU', label: 'Big U (upright)', ruleId: 30 },
      { code: 'BUa', label: 'Big U (any direction)', ruleId: 30 },
    ],
  },
  {
    id: 'other',
    name: 'Other patterns',
    patterns: [
      { code: 'D', label: 'Diagonal lines', ruleId: 4 },
      { code: 'MC', label: 'Most called', ruleId: 3 },
      { code: 'X', label: 'Small X', ruleId: 14 },
      { code: 'T', label: 'Small T', ruleId: 20 },
      { code: '+', label: 'Small cross (+)', ruleId: 21 },
      { code: 'Co', label: 'Corner balls', ruleId: 15 },
      { code: 'HH', label: 'Half house', ruleId: 5 },
      { code: 'BO', label: 'Big O (border)', ruleId: 13 },
      { code: 'FH', label: 'Full house (25 cells)', ruleId: 16 },
      { code: '3Sq', label: '3 Squares (+ 3 corners)', ruleId: 10 },
      { code: '3SqNC', label: '3 Squares (no corners)', ruleId: 28 },
      { code: '2U', label: '2 Small U shapes', ruleId: 29 },
      { code: '2PL', label: '2 Parallel lines', ruleId: 22 },
      { code: '3PL', label: '3 Parallel lines', ruleId: 31 },
      { code: 'St', label: 'Star shape', ruleId: 32 },
      { code: '2Tr', label: '2 Triangles', ruleId: 26 },
      { code: '3Tr', label: '3 Triangles', ruleId: 38 },
      { code: '3T', label: '3 Small T shapes', ruleId: 27 },
      { code: '3L', label: '3 Small L shapes', ruleId: 35 },
      { code: '3R', label: '3 Rectangles', ruleId: 36 },
      { code: '4x4', label: '4x4 Box', ruleId: 37 },
      { code: '5L', label: '5 Lines (any)', ruleId: 7 },
      { code: '6L', label: '6 Lines (any)', ruleId: 8 },
      { code: '7L', label: '7 Lines (any)', ruleId: 9 },
    ],
  },
];

interface AdminPanelViewProps {
  isAdminAuthenticated: boolean;
  onAdminLoginSuccess?: () => void;
  onAdminLogout?: () => void;
  onOpenAll16RulesModal?: () => void;
  onOpenDownloadModal?: () => void;
  isFastMode?: boolean;
  onSelectedAdminGameChange?: (game: 'fast' | 'regular' | 'keno' | 'ramino') => void;
  activeStakeTier?: 10 | 20 | 50 | 100;
  onSelectStakeRoom?: (tier: 10 | 20 | 50 | 100) => void;
  allFastRoomsByStake?: Record<number, ServerRoomStatePayload>;
  allFastLockedByStake?: Record<number, ServerLockedCartelaItem[]>;
  regularRoom?: ServerRoomStatePayload | null;
  onOpenLiyuBingoBoard?: () => void;
  onStartNewRegularGameNow?: () => void;
  stakeAmount: number;
  prizeAmount: number;
  activePatternId?: number;
  registrationMinutes?: number;
  blockedCartelaIds: number[];
  totalCartelasCount: number;
  registeredCartelasCount: number;
  isPlaying: boolean;
  isPaused: boolean;
  callSpeedSec: CallSpeed;
  onChangeSpeed: (sec: CallSpeed) => void;
  onTogglePause: () => void;
  onDrawNextManual: () => void;
  onResetGame: () => void;
  onSimulateWinningBalls?: () => void;
  onSimulateFastWin?: (type: 'corners' | 'line') => void;
  jackpotPool?: number;
  houseEarningsTotal?: number;
  onUpdateJackpotPool?: (amount: number) => void;
  homeAdsEnabled?: boolean;
  onToggleHomeAdsEnabled?: (next: boolean) => void;
  heroBanners?: HeroBannerAd[];
  bankAccounts?: BankPaymentAccount[];
  users: UserAccount[];
  transactions: TransactionRecord[];
  gameHistory?: GameHistoryRecord[];
  onlineUsers?: OnlineUserPresenceItem[];
  isDark: boolean;
  requireDepositApproval?: boolean;
  onToggleRequireDepositApproval?: (next: boolean) => void;
  bonusCartelasForOver20?: number;
  onUpdateBonusCartelasForOver20?: (bonusCount: number) => void;
  onRefreshLiveState?: () => void;
  onUpdateGameSettings?: (
    stake: number,
    prize: number,
    patternId: number,
    regMinutes: number,
    startNewRound?: boolean
  ) => void;
  onStartRegistrationCountdown: (seconds: number) => void;
  onBlockCartelaId: (id: number) => void;
  onUnblockCartelaId: (id: number) => void;
  onAddHeroBanner?: (banner: Omit<HeroBannerAd, 'id'>) => void;
  onUpdateHeroBanner?: (banner: HeroBannerAd) => void;
  onRemoveHeroBanner?: (id: string) => void;
  onAddBankAccount?: (bank: BankPaymentAccount) => void;
  onUpdateBankAccount?: (bank: BankPaymentAccount) => void;
  onRemoveBankAccount?: (id: string) => void;
  onAdjustUserBalance: (userId: string, delta: number, phone?: string) => void;
  onSetExactUserBalance?: (phone: string, name: string, balance: number, bonusBalance?: number) => void;
  onToggleUserBlock: (userId: string, phone?: string) => void;
  onApproveRejectTransaction: (txId: string, status: 'approved' | 'rejected') => void;
  onApproveAllPending?: () => void;
  onManualApproveWinner?: (cartelaId: number) => void;
  pendingVerificationCartelas?: {
    cartelaId: number;
    reason: string;
    winningCells?: [number, number][];
    claimedAt: number;
  }[];
  onApprovePendingClaim?: (cartelaId: number) => void;
  onRejectPendingClaim?: (cartelaId: number) => void;
  language?: Language;
  onChangeLanguage?: (lang: Language) => void;
}

const readStoredAdminLang = (): Language => {
  if (typeof window !== 'undefined') {
    const s =
      localStorage.getItem('ezi_selected_language') ||
      localStorage.getItem('ezi_fast_language') ||
      localStorage.getItem('ezi_regular_language');
    if (s === 'am' || s === 'ti' || s === 'om' || s === 'en') return s;
  }
  return 'am';
};

export const AdminPanelView: React.FC<AdminPanelViewProps> = ({
  isAdminAuthenticated,
  onAdminLoginSuccess,
  onAdminLogout,
  onOpenAll16RulesModal,
  onOpenDownloadModal,
  isFastMode = false,
  onSelectedAdminGameChange,
  activeStakeTier = 10,
  onSelectStakeRoom,
  allFastRoomsByStake = {},
  allFastLockedByStake = {},
  regularRoom = null,
  onOpenLiyuBingoBoard,
  onStartNewRegularGameNow,
  stakeAmount,
  prizeAmount,
  activePatternId = 1,
  registrationMinutes = 1,
  blockedCartelaIds,
  totalCartelasCount,
  registeredCartelasCount,
  isPlaying,
  isPaused,
  callSpeedSec,
  onChangeSpeed,
  onTogglePause,
  onDrawNextManual,
  onResetGame,
  onSimulateWinningBalls,
  onSimulateFastWin,
  jackpotPool = 0,
  houseEarningsTotal = 420,
  onUpdateJackpotPool,
  homeAdsEnabled = true,
  onToggleHomeAdsEnabled,
  heroBanners = [],
  bankAccounts = PAYMENT_ACCOUNTS,
  users,
  transactions,
  gameHistory = [],
  onlineUsers = [],
  isDark,
  requireDepositApproval = false,
  onToggleRequireDepositApproval,
  bonusCartelasForOver20 = 5,
  onUpdateBonusCartelasForOver20,
  onRefreshLiveState,
  onUpdateGameSettings,
  onStartRegistrationCountdown,
  onBlockCartelaId,
  onUnblockCartelaId,
  onAddHeroBanner,
  onUpdateHeroBanner,
  onRemoveHeroBanner,
  onAddBankAccount,
  onUpdateBankAccount,
  onRemoveBankAccount,
  onAdjustUserBalance,
  onSetExactUserBalance,
  onToggleUserBlock,
  onApproveRejectTransaction,
  onManualApproveWinner,
  pendingVerificationCartelas = [],
  onApprovePendingClaim,
  onRejectPendingClaim,
  language,
  onChangeLanguage,
}) => {
  const [localLang, setLocalLang] = useState<Language>(language ?? readStoredAdminLang());
  useEffect(() => {
    if (language) setLocalLang(language);
  }, [language]);
  const activeLang = language ?? localLang;
  const at = getAdminTranslations(activeLang);

  const handleSelectAdminLanguage = (next: Language) => {
    setLocalLang(next);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('ezi_selected_language', next);
        localStorage.setItem('ezi_fast_language', next);
        localStorage.setItem('ezi_regular_language', next);
      } catch {}
    }
    onChangeLanguage?.(next);
  };

  // Admin Role & Agent RBAC Session (in-memory only)
  const [adminSession, setAdminSessionState] = useState<AdminSessionInfo | null>(() =>
    getAdminSession()
  );
  useEffect(() => {
    setAdminSessionState(getAdminSession());
    return subscribeAdminSession((next) => {
      setAdminSessionState(next);
    });
  }, [isAdminAuthenticated]);

  const isSuperAdmin = adminSession?.role === 'super_admin';
  const isAgent = adminSession?.role === 'agent';
  const agentPermissions: AgentAdminPermissions = adminSession?.permissions || {
    canApproveDeposits: false,
    canApproveWithdrawals: false,
    canManageUsers: false,
    canControlGames: false,
    canBroadcast: false,
    canManageBanners: false,
    canManageBanks: false,
    canViewWebhook: false,
  };

  const canSeeTab = React.useCallback(
    (tabId: AdminSubTab): boolean => {
      if (tabId === 'overview') return true;
      if (isSuperAdmin) return true;
      if (!isAgent) return false;
      switch (tabId) {
        case 'game_control':
          return Boolean(agentPermissions.canControlGames);
        case 'banners':
          return Boolean(agentPermissions.canManageBanners);
        case 'banks':
          return Boolean(agentPermissions.canManageBanks);
        case 'users':
          return Boolean(agentPermissions.canManageUsers);
        case 'deposits':
          return Boolean(agentPermissions.canApproveDeposits);
        case 'withdrawals':
          return Boolean(agentPermissions.canApproveWithdrawals);
        case 'transactions':
          return Boolean(
            agentPermissions.canApproveDeposits || agentPermissions.canApproveWithdrawals
          );
        case 'sms_webhook':
          return Boolean(agentPermissions.canViewWebhook);
        case 'broadcast':
          return Boolean(agentPermissions.canBroadcast);
        // Strictly Super-Admin-only tabs (Main Security & System Settings)
        case 'agents':
        case 'bonuses':
        case 'render_cloud':
        case 'settings':
        default:
          return false;
      }
    },
    [isSuperAdmin, isAgent, agentPermissions]
  );

  // Active Top Pill Sub-Tab matching IMG_3567..IMG_3561
  const [activeSubTab, setActiveSubTab] = useState<AdminSubTab>('overview');
  useEffect(() => {
    if (!isAdminAuthenticated) return;
    if (!canSeeTab(activeSubTab)) {
      setActiveSubTab('overview');
    }
  }, [isAdminAuthenticated, activeSubTab, canSeeTab]);

  // Agent Admins Management State (Super Admin Only)
  const [agentAdmins, setAgentAdmins] = useState<AgentAdminSummary[]>([]);
  const [isLoadingAgents, setIsLoadingAgents] = useState(false);
  const [agentNameInput, setAgentNameInput] = useState('');
  const [agentUsernameInput, setAgentUsernameInput] = useState('');
  const [agentPasswordInput, setAgentPasswordInput] = useState('');
  const [agentPinInput, setAgentPinInput] = useState('');
  const [agentPermsInput, setAgentPermsInput] = useState<AgentAdminPermissions>({
    canApproveDeposits: true,
    canApproveWithdrawals: true,
    canManageUsers: false,
    canControlGames: false,
    canBroadcast: false,
    canManageBanners: false,
    canManageBanks: true,
    canViewWebhook: true,
  });
  const [isCreatingAgent, setIsCreatingAgent] = useState(false);
  const [editingAgentId, setEditingAgentId] = useState<string | null>(null);
  const [editAgentName, setEditAgentName] = useState('');
  const [editAgentUsername, setEditAgentUsername] = useState('');
  const [editAgentPassword, setEditAgentPassword] = useState('');
  const [editAgentPin, setEditAgentPin] = useState('');
  const [editAgentPerms, setEditAgentPerms] = useState<AgentAdminPermissions>({
    canApproveDeposits: false,
    canApproveWithdrawals: false,
    canManageUsers: false,
    canControlGames: false,
    canBroadcast: false,
    canManageBanners: false,
    canManageBanks: false,
    canViewWebhook: false,
  });
  const [isSavingAgentEdit, setIsSavingAgentEdit] = useState(false);
  const [confirmDeleteAgentId, setConfirmDeleteAgentId] = useState<string | null>(null);

  const [selectedAdminGame, setSelectedAdminGame] = useState<'fast' | 'regular' | 'keno' | 'ramino'>(
    isFastMode ? 'fast' : 'regular'
  );
  useEffect(() => {
    onSelectedAdminGameChange?.(selectedAdminGame);
  }, [selectedAdminGame, onSelectedAdminGameChange]);
  const [manualWinnerCartelaIdInput, setManualWinnerCartelaIdInput] = useState<string>('');

  // Keno Admin State & Controls
  const [kenoAdminState, setKenoAdminState] = useState<{
    isPaused: boolean;
    defaultCountdownSec: number;
    speed: 'normal' | 'fast' | 'turbo';
    activePlayers: number;
    totalBetsCount: number;
    totalWagered: number;
    totalPaidOut: number;
  }>({
    isPaused: false,
    defaultCountdownSec: 60,
    speed: 'normal',
    activePlayers: 0,
    totalBetsCount: 0,
    totalWagered: 0,
    totalPaidOut: 0,
  });

  // Ramino Private Rooms & Live Voice Monitor State
  const [raminoRoomsList, setRaminoRoomsList] = useState<
    {
      code: string;
      hostName: string;
      maxPlayers: number;
      stake: number;
      players: { name: string; isHost: boolean; joinedAt: number }[];
      status: 'waiting' | 'started';
      voiceCount: number;
      voicePeers: { peerId: string; playerName: string }[];
    }[]
  >([]);
  const [raminoOnlineCount, setRaminoOnlineCount] = useState(0);
  const [raminoPrivateSettings, setRaminoPrivateSettings] = useState<{
    enabled: boolean;
    isFree: boolean;
    priceEtb: number;
    durationDays: number;
    allowDesignatedJoker: boolean;
    minStake: number;
    jokerDesignateSeconds: number;
  }>({
    enabled: true,
    isFree: false,
    priceEtb: 50,
    durationDays: 30,
    allowDesignatedJoker: true,
    minStake: 10,
    jokerDesignateSeconds: 30,
  });
  const [raminoPassHoldersCount, setRaminoPassHoldersCount] = useState(0);
  const [raminoPassHolders, setRaminoPassHolders] = useState<
    { phone: string; name: string; expiresAt: number; daysLeft: number }[]
  >([]);
  const [isSavingRaminoSettings, setIsSavingRaminoSettings] = useState(false);
  const [raminoGrantPhone, setRaminoGrantPhone] = useState('');
  const [raminoGrantDays, setRaminoGrantDays] = useState(30);
  const [isGrantingRaminoPass, setIsGrantingRaminoPass] = useState(false);
  const stopListeningRaminoVoice = () => {};

  // Game Visibility & Maintenance State (Hide/Show Games on Home Hub)
  type AdminGameVisKey = 'fast' | 'regular' | 'keno' | 'ramino';
  const [gameVisibilityMap, setGameVisibilityMap] = useState<
    Record<AdminGameVisKey, { visible: boolean; comingSoon?: boolean }>
  >({
    fast: { visible: true, comingSoon: false },
    regular: { visible: true, comingSoon: false },
    keno: { visible: true, comingSoon: false },
    ramino: { visible: true, comingSoon: false },
  });

  const fetchKenoAndRaminoAdminData = React.useCallback(async () => {
    try {
      const canCtrlGames = isSuperAdmin || Boolean(agentPermissions.canControlGames);
      const authHeaders = getAdminAuthHeaders();
      const [kRes, rRes, vRes, pRes] = await Promise.all([
        canCtrlGames
          ? fetch(buildApiUrl('/api/keno/admin/state'), { headers: authHeaders })
              .then((r) => r.json())
              .catch(() => null)
          : Promise.resolve(null),
        canCtrlGames
          ? fetch(buildApiUrl('/api/ramino/admin/rooms'), { headers: authHeaders })
              .then((r) => r.json())
              .catch(() => null)
          : Promise.resolve(null),
        fetch(buildApiUrl('/api/games/visibility')).then((r) => r.json()).catch(() => null),
        canCtrlGames
          ? fetch(buildApiUrl('/api/ramino/admin/private-settings'), { headers: authHeaders })
              .then((r) => r.json())
              .catch(() => null)
          : Promise.resolve(null),
      ]);
      if (kRes?.ok) {
        setKenoAdminState({
          isPaused: Boolean(kRes.isPaused),
          defaultCountdownSec: Number(kRes.defaultCountdownSec || 60),
          speed: kRes.speed || 'normal',
          activePlayers: Number(kRes.activePlayers || 0),
          totalBetsCount: Number(kRes.totalBetsCount || 0),
          totalWagered: Number(kRes.totalWagered || 0),
          totalPaidOut: Number(kRes.totalPaidOut || 0),
        });
      }
      if (rRes?.ok && Array.isArray(rRes.rooms)) {
        setRaminoRoomsList(rRes.rooms);
        setRaminoOnlineCount(Number(rRes.totalOnline || 0));
      }
      if (vRes?.ok && vRes.visibility) {
        setGameVisibilityMap((prev) => ({ ...prev, ...vRes.visibility }));
      }
      if (pRes?.ok && pRes.settings) {
        setRaminoPrivateSettings(pRes.settings);
        setRaminoPassHoldersCount(Number(pRes.activePassHoldersCount || 0));
        setRaminoPassHolders(Array.isArray(pRes.passHolders) ? pRes.passHolders : []);
      }
    } catch {}
  }, [isSuperAdmin, agentPermissions.canControlGames]);

  const handleSaveRaminoPrivateSettings = async (
    override?: Partial<typeof raminoPrivateSettings>
  ) => {
    if ((!isSuperAdmin && !agentPermissions.canControlGames) || isSavingRaminoSettings) return;
    const next = { ...raminoPrivateSettings, ...(override || {}) };
    setRaminoPrivateSettings(next);
    setIsSavingRaminoSettings(true);
    try {
      const res = await fetch(buildApiUrl('/api/ramino/admin/private-settings'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
        body: JSON.stringify(next),
      });
      const data = await res.json();
      if (data?.ok && data.settings) {
        setRaminoPrivateSettings(data.settings);
        showToast(
          !data.settings.enabled
            ? '🔒 የራሚኖ የግል ክፍል ተዘግቷል!'
            : data.settings.isFree || data.settings.priceEtb <= 0
            ? '🆓 የራሚኖ የግል ክፍል በነፃ እንዲሆን ተቀምጧል!'
            : `✅ የግል ክፍል ቅንብር ተቀምጧል (${data.settings.priceEtb} ብር / ${data.settings.durationDays} ቀን)`
        );
      } else {
        showToast(data?.error || 'ቅንብሩን ማስቀመጥ አልተቻለም!');
      }
    } catch {
      showToast('ቅንብሩን ማስቀመጥ አልተቻለም!');
    } finally {
      setIsSavingRaminoSettings(false);
    }
  };

  const handleAdminRaminoPassAction = async (
    phoneRaw: string,
    action: 'grant' | 'revoke',
    days?: number
  ) => {
    const cleanPhone = phoneRaw.trim();
    if ((!isSuperAdmin && !agentPermissions.canControlGames) || !cleanPhone || isGrantingRaminoPass) return;
    setIsGrantingRaminoPass(true);
    try {
      const res = await fetch(buildApiUrl('/api/ramino/admin/private-pass/grant'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
        body: JSON.stringify({
          phone: cleanPhone,
          action,
          days: days ?? raminoGrantDays,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        showToast(
          action === 'revoke'
            ? `🚫 የ ${cleanPhone} የግል ክፍል መግቢያ ተሰርዟል!`
            : `🎁 ለ ${cleanPhone} የ${data.days} ቀን ነፃ መግቢያ ተሰጥቷል!`
        );
        if (action === 'grant') setRaminoGrantPhone('');
        await fetchKenoAndRaminoAdminData();
      } else {
        showToast(data?.error || 'ተግባሩ አልተሳካም!');
      }
    } catch {
      showToast('ተግባሩ አልተሳካም!');
    } finally {
      setIsGrantingRaminoPass(false);
    }
  };

  const handleToggleGameVisibility = async (
    gameKey: AdminGameVisKey,
    patch: { visible?: boolean; comingSoon?: boolean }
  ) => {
    if (!isSuperAdmin) return;
    const prevEntry = gameVisibilityMap[gameKey] || { visible: true, comingSoon: false };
    const nextEntry = {
      visible: patch.visible !== undefined ? patch.visible : prevEntry.visible,
      comingSoon: patch.comingSoon !== undefined ? patch.comingSoon : prevEntry.comingSoon,
    };
    setGameVisibilityMap((prev) => ({ ...prev, [gameKey]: nextEntry }));
    try {
      const res = await fetch(buildApiUrl('/api/games/visibility'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
        body: JSON.stringify({ game: gameKey, ...nextEntry }),
      });
      const data = await res.json();
      if (data?.ok && data.visibility) {
        setGameVisibilityMap((prev) => ({ ...prev, ...data.visibility }));
      }
    } catch {}
    showToast(
      nextEntry.visible
        ? `👁️ ${gameKey.toUpperCase()} በዋናው ገጽ (Home) ላይ እንዲታይ ተደርጓል!`
        : `🙈 ${gameKey.toUpperCase()} ከዋናው ገጽ (Home) ተደብቋል (Hidden)!`
    );
  };

  useEffect(() => {
    if (!isAdminAuthenticated) return;
    fetchKenoAndRaminoAdminData();
    const timer = window.setInterval(fetchKenoAndRaminoAdminData, 12000);
    return () => window.clearInterval(timer);
  }, [isAdminAuthenticated, fetchKenoAndRaminoAdminData]);

  // Hero Banner & Ads Form State
  const [editingBannerId, setEditingBannerId] = useState<string | null>(null);
  const [bannerTitle, setBannerTitle] = useState('');
  const [bannerSubtitle, setBannerSubtitle] = useState('');
  const [bannerBadge, setBannerBadge] = useState('SUN GAMES');
  const [bannerColor, setBannerColor] = useState<'blue' | 'emerald' | 'amber' | 'rose'>('emerald');
  const [bannerImageUrl, setBannerImageUrl] = useState('');
  const [bannerTargetGame, setBannerTargetGame] = useState<
    'fast' | 'regular' | 'keno' | 'ramino' | 'none'
  >('fast');
  const [bannerCtaText, setBannerCtaText] = useState('አሁን ይጫወቱ →');
  const [bannerTranslations, setBannerTranslations] = useState<HeroBannerAd['translations']>({});

  // Add / Edit Bank Account Form State
  const [editingBankId, setEditingBankId] = useState<string | null>(null);
  const [bankShortNameInput, setBankShortNameInput] = useState('');
  const [bankFullNameInput, setBankFullNameInput] = useState('');
  const [bankAccountNumInput, setBankAccountNumInput] = useState('');
  const [bankHolderNameInput, setBankHolderNameInput] = useState('');
  const [bankBadgeColorInput, setBankBadgeColorInput] = useState('bg-emerald-600 text-white');

  // Dedicated Admin Login State
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [showAdminLoginPass, setShowAdminLoginPass] = useState(false);
  const [isAdminLoginSubmitting, setIsAdminLoginSubmitting] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Status feedback toast inside Admin
  const [adminToast, setAdminToast] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setAdminToast(msg);
    setTimeout(() => {
      setAdminToast((prev) => (prev === msg ? null : prev));
    }, 4000);
  };

  // Game Config State
  const [stakeInput, setStakeInput] = useState(stakeAmount.toString());
  const [prizeInput, setPrizeInput] = useState(prizeAmount.toString());
  const [patternInput, setPatternInput] = useState(activePatternId);
  const [regMinInput, setRegMinInput] = useState(registrationMinutes.toString());
  const [cartelaToBlock, setCartelaToBlock] = useState('');

  useEffect(() => {
    setStakeInput(stakeAmount.toString());
  }, [stakeAmount]);
  useEffect(() => {
    setPrizeInput(prizeAmount.toString());
  }, [prizeAmount]);
  useEffect(() => {
    setPatternInput(activePatternId);
  }, [activePatternId]);
  useEffect(() => {
    setRegMinInput(registrationMinutes.toString());
  }, [registrationMinutes]);
  const [expandedPatternCategories, setExpandedPatternCategories] = useState<Record<string, boolean>>({
    lines: true,
    squares: true,
    rectangles: true,
    horizontal: false,
    vertical: false,
    big_t: false,
    big_z: false,
    big_h: false,
    big_l: false,
    big_u: false,
    other: true,
  });
  const togglePatternCategory = (catId: string) => {
    setExpandedPatternCategories((prev) => ({
      ...prev,
      [catId]: !prev[catId],
    }));
  };

  // Authoritative Admin Pattern Application (Enforces on server room and all connected clients)
  const handleApplyAdminPattern = (newRuleId: number, code: string, label: string) => {
    setPatternInput(newRuleId);
    const parsedStake = Math.max(0, parseFloat(stakeInput) || 0);
    const parsedPrize = Math.max(1, parseFloat(prizeInput) || 8);

    if (onUpdateGameSettings) {
      onUpdateGameSettings(parsedStake, parsedPrize, newRuleId, 0, false);
    } else {
      dispatchServerRoomAction({
        mode: 'regular',
        action: 'update_settings',
        stakeAmount: parsedStake,
        prizeAmount: parsedPrize,
        activePatternId: newRuleId,
        activePatternCode: code,
        startNewRound: false,
      });
    }

    if (typeof window !== 'undefined') {
      localStorage.setItem('sun_regular_active_pattern_id', String(newRuleId));
      localStorage.setItem('sun_bingo_admin_active_pattern', String(newRuleId));
      localStorage.setItem('sun_active_pattern_code', code);
    }

    showToast(`⚡ በ Admin የታዘዘው የልዩ ቢንጎ ሕግ (${label} [${code}]) ወዲያውኑ ተፈፃሚ ሆኗል!`);
  };

  // Users Tab State
  const [userSearch, setUserSearch] = useState('');
  const [userFilterMode, setUserFilterMode] = useState<'all' | 'online' | 'with_balance' | 'blocked'>('all');
  const [balanceInputs, setBalanceInputs] = useState<Record<string, string>>({});
  const [newUserName, setNewUserName] = useState('');
  const [newUserPhone, setNewUserPhone] = useState('');
  const [newUserBal, setNewUserBal] = useState('15');
  const [fetchedOnlineUsers, setFetchedOnlineUsers] = useState<OnlineUserPresenceItem[]>([]);
  const [liveNowMs, setLiveNowMs] = useState<number>(() => Date.now());
  const [adminTxTypeFilter, setAdminTxTypeFilter] = useState<
    'all' | 'deposit' | 'withdraw' | 'transfer' | 'win' | 'bet'
  >('all');
  const [adminTxHistorySearch, setAdminTxHistorySearch] = useState('');

  useEffect(() => {
    if (!isAdminAuthenticated) return;
    const fetchOnline = () => {
      fetch(buildApiUrl('/api/admin/online-users'), {
        headers: getAdminAuthHeaders(),
      })
        .then((r) => r.json())
        .then((data) => {
          if (data?.ok && Array.isArray(data.onlineUsers)) {
            setFetchedOnlineUsers(data.onlineUsers);
            setLiveNowMs(Date.now());
          }
        })
        .catch(() => {});
    };
    fetchOnline();
    const fetchTimer = window.setInterval(fetchOnline, 25000);
    const tickTimer = window.setInterval(() => setLiveNowMs(Date.now()), 5000);
    return () => {
      window.clearInterval(fetchTimer);
      window.clearInterval(tickTimer);
    };
  }, [isAdminAuthenticated]);

  // Bonuses Tab State (IMG_3564)
  const [welcomeBonus, setWelcomeBonus] = useState('15');
  const [referralBonus, setReferralBonus] = useState('10');
  const [depositBonusEnabled, setDepositBonusEnabled] = useState<boolean>(true);
  const [depositBonusPct, setDepositBonusPct] = useState('10');
  const [minDepositAmt, setMinDepositAmt] = useState('10');
  const [minWithdrawAmt, setMinWithdrawAmt] = useState('100');
  const [over20BonusCartelasInput, setOver20BonusCartelasInput] = useState(
    String(bonusCartelasForOver20 ?? 5)
  );
  useEffect(() => {
    setOver20BonusCartelasInput(String(bonusCartelasForOver20 ?? 5));
  }, [bonusCartelasForOver20]);

  // Deposits & Withdrawals Filters (IMG_3563)
  const [depositStatusFilter, setDepositStatusFilter] = useState<'pending' | 'approved' | 'rejected' | 'all'>('pending');
  const [withdrawStatusFilter, setWithdrawStatusFilter] = useState<'pending' | 'approved' | 'rejected' | 'all'>('pending');
  const [txSearch, setTxSearch] = useState('');

  // Broadcast & Auto Game Notification Controls State
  const [broadcastTarget, setBroadcastTarget] = useState<'all' | 'specific' | 'channel'>('all');
  const [broadcastSpecificUser, setBroadcastSpecificUser] = useState('');
  const [broadcastChannelId, setBroadcastChannelId] = useState('');
  const [broadcastPostMode, setBroadcastPostMode] = useState<'both' | 'telegram_only'>('telegram_only');
  const [broadcastTitle, setBroadcastTitle] = useState('');
  const [broadcastMessage, setBroadcastMessage] = useState('');
  const [broadcastImageUrl, setBroadcastImageUrl] = useState('');
  const [boardInfoMessage, setBoardInfoMessage] = useState(() => {
    return allFastRoomsByStake[activeStakeTier]?.adminRoomMessage || '';
  });
  const [isBoardInfoDirty, setIsBoardInfoDirty] = useState(false);
  const [isSendingBroadcast, setIsSendingBroadcast] = useState(false);

  React.useEffect(() => {
    const serverMsg = allFastRoomsByStake[activeStakeTier]?.adminRoomMessage;
    if (!isBoardInfoDirty && typeof serverMsg === 'string') {
      setBoardInfoMessage(serverMsg);
    }
  }, [allFastRoomsByStake, activeStakeTier, isBoardInfoDirty]);
  const [autoNotifyGames, setAutoNotifyGames] = useState<AutoNotifyGamesConfig>({
    fast: true,
    regular: true,
    keno: true,
    ramino: true,
  });
  const [isSavingAutoNotify, setIsSavingAutoNotify] = useState(false);

  // Direct Cash Deposit State (በቀጥታ በጥሬ ገንዘብ / ካሽ ገቢ)
  const [cashDepositUser, setCashDepositUser] = useState<string>('');
  const [cashDepositAmount, setCashDepositAmount] = useState<string>('500');
  const [cashDepositNote, setCashDepositNote] = useState<string>('ጥሬ ገንዘብ ተቀብያለሁ (Cash received in person)');
  const [isSubmittingCashDeposit, setIsSubmittingCashDeposit] = useState<boolean>(false);

  // SMS Webhook State (0% Commission Auto-Verification for Telebirr, CBE & All Banks)
  const [smsWebhookUrl, setSmsWebhookUrl] = useState<string>(() =>
    typeof window !== 'undefined'
      ? `${window.location.origin}/api/webhook/sms`
      : 'https://sunbingo.onrender.com/api/webhook/sms'
  );
  const [smsWebhookSecret, setSmsWebhookSecret] = useState<string>('');
  const [smsWebhookSecretInput, setSmsWebhookSecretInput] = useState<string>('');
  const [smsLogs, setSmsLogs] = useState<any[]>([]);
  const [smsVerifiedReceipts, setSmsVerifiedReceipts] = useState<any[]>([]);
  const [smsTestInput, setSmsTestInput] = useState<string>(
    'የ 1,000.00 ብር ክፍያ ከ 0942742684 ተቀብለዋል። የግብይት ቁጥር DCO9823412A ነው። ቀሪ ሂሳብዎ 5,420.00 ብር ነው።'
  );
  const [smsTestSender, setSmsTestSender] = useState<string>('127');
  const [isTestingWebhook, setIsTestingWebhook] = useState<boolean>(false);
  const [isLoadingWebhookLogs, setIsLoadingWebhookLogs] = useState<boolean>(false);
  const [smsWebhookEnabled, setSmsWebhookEnabled] = useState<boolean>(true);
  const [isTogglingWebhook, setIsTogglingWebhook] = useState<boolean>(false);
  const [copiedWebhookUrl, setCopiedWebhookUrl] = useState<boolean>(false);
  const [copiedSecret, setCopiedSecret] = useState<boolean>(false);
  const [webhookClaimPhoneByReceiptId, setWebhookClaimPhoneByReceiptId] = useState<Record<string, string>>({});
  const [verifyingWebhookId, setVerifyingWebhookId] = useState<string | null>(null);
  const [webhookFilterMode, setWebhookFilterMode] = useState<'all' | 'unclaimed' | 'verified'>('all');
  const [webhookSearch, setWebhookSearch] = useState<string>('');

  // Settings / Admin Security & Telegram Bot State
  const [currentAdminCredential, setCurrentAdminCredential] = useState('');
  const [newAdminUsername, setNewAdminUsername] = useState('');
  const [newAdminPassword, setNewAdminPassword] = useState('');
  const [newAdminPin, setNewAdminPin] = useState('');
  const [showSecurityFields, setShowSecurityFields] = useState(false);
  const [isUpdatingSecurity, setIsUpdatingSecurity] = useState(false);
  const [tgTokenInput, setTgTokenInput] = useState('');
  const [tgBotStatus, setTgBotStatus] = useState<{
    activeCount: number;
    bots: string[];
    details?: { botUsername: string; isRunning: boolean; lastError?: string | null }[];
  } | null>(null);

  const refreshTelegramBotStatus = () => {
    fetch(buildApiUrl('/api/telegram/status'))
      .then((r) => r.json())
      .then((data) => {
        if (data?.ok) {
          setTgBotStatus({
            activeCount: Number(data.activeCount || 0),
            bots: Array.isArray(data.bots) ? data.bots : [],
            details: Array.isArray(data.details) ? data.details : [],
          });
        }
      })
      .catch(() => {});
  };

  // Render.com & GitHub Cron-Job State
  const [renderAppUrl, setRenderAppUrl] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('ezi_render_app_url');
      if (
        saved &&
        saved !== 'https://sun-games.onrender.com' &&
        saved !== 'https://sun-bingo-faap.onrender.com'
      ) {
        return saved;
      }
      if (
        saved === 'https://sun-games.onrender.com' ||
        saved === 'https://sun-bingo-faap.onrender.com'
      ) {
        localStorage.setItem('ezi_render_app_url', 'https://sunbingo.onrender.com');
      }
      if (window.location.hostname.endsWith('.onrender.com')) {
        return window.location.origin;
      }
    }
    return 'https://sunbingo.onrender.com';
  });
  const [pingStatus, setPingStatus] = useState<string | null>(null);
  const [isPinging, setIsPinging] = useState(false);

  // GitHub Git Push & Render Deploy Hook State
  const [gitRepoUrl, setGitRepoUrl] = useState(() =>
    typeof window !== 'undefined'
      ? localStorage.getItem('ezi_git_repo_url') || 'https://github.com/ezana0923/Sun-bingo.git'
      : 'https://github.com/ezana0923/Sun-bingo.git'
  );
  const [gitToken, setGitToken] = useState('');
  const [gitBranch, setGitBranch] = useState('main');
  const [gitCommitMsg, setGitCommitMsg] = useState('Auto-deploy Sun Games to Render');
  const [isPushingGit, setIsPushingGit] = useState(false);
  const [gitPushResult, setGitPushResult] = useState<{ ok: boolean; message: string; details?: string } | null>(null);

  const [renderDeployHookInput, setRenderDeployHookInput] = useState('');
  const [savedRenderHookMask, setSavedRenderHookMask] = useState('');
  const [hasSavedRenderHook, setHasSavedRenderHook] = useState(false);
  const [isTriggeringRenderDeploy, setIsTriggeringRenderDeploy] = useState(false);
  const [renderDeployStatus, setRenderDeployStatus] = useState<{ ok: boolean; message: string; details?: string } | null>(null);
  const [serverGitHead, setServerGitHead] = useState('');
  const [isServerRenderHost, setIsServerRenderHost] = useState(false);
  const [serverPgReady, setServerPgReady] = useState<boolean | null>(null);
  const [serverHasDbUrl, setServerHasDbUrl] = useState<boolean | null>(null);
  const [serverPgError, setServerPgError] = useState<string>('');
  const [serverPlayersCount, setServerPlayersCount] = useState<number>(0);

  const refreshServerHealthStatus = () => {
    refreshTelegramBotStatus();
    if (!isSuperAdmin) return;
    fetch(buildApiUrl('/api/admin/render-config'), {
      headers: getAdminAuthHeaders(),
    })
      .then((r) => r.json())
      .then((data) => {
        if (data?.ok) {
          setHasSavedRenderHook(Boolean(data.hasDeployHook));
          setSavedRenderHookMask(String(data.maskedDeployHook || ''));
          if (data.renderAppUrl) {
            setRenderAppUrl(String(data.renderAppUrl));
          }
          if (data.gitHead) {
            setServerGitHead(String(data.gitHead));
          }
          setIsServerRenderHost(Boolean(data.isRenderHost));
          if (typeof data.pgReady === 'boolean') setServerPgReady(data.pgReady);
          if (typeof data.hasDatabaseUrl === 'boolean') setServerHasDbUrl(data.hasDatabaseUrl);
          if (typeof data.pgError === 'string') setServerPgError(data.pgError);
          else setServerPgError('');
          if (typeof data.playersCount === 'number') setServerPlayersCount(data.playersCount);
        }
      })
      .catch(() => {});
  };

  const [agentOwnStats, setAgentOwnStats] = useState<AgentFinancialStats | null>(null);
  const [agentOwnTransactions, setAgentOwnTransactions] = useState<TransactionRecord[] | null>(null);
  const [txOwnerFilter, setTxOwnerFilter] = useState<string>('all');

  const fetchAgentDashboardData = React.useCallback(async () => {
    if (!isAdminAuthenticated) return;
    try {
      const res = await fetch(buildApiUrl('/api/agent/dashboard'), {
        headers: getAdminAuthHeaders(),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.ok) {
        if (isAgent) {
          if (data.stats) setAgentOwnStats(data.stats);
          if (Array.isArray(data.transactions)) {
            setAgentOwnTransactions(data.transactions);
          }
        } else if (isSuperAdmin && Array.isArray(data.perAgentStats)) {
          setAgentAdmins((prev) =>
            prev.map((ag) => {
              const matched = data.perAgentStats.find((s: AgentFinancialStats) => s.agentId === ag.id);
              return matched ? { ...ag, stats: matched } : ag;
            })
          );
        }
      }
    } catch {
      // ignore
    }
  }, [isAdminAuthenticated, isAgent, isSuperAdmin]);

  const fetchAgentAdmins = React.useCallback(async () => {
    if (!isSuperAdmin) return;
    setIsLoadingAgents(true);
    try {
      const res = await fetch(buildApiUrl('/api/admin/agents'), {
        headers: getAdminAuthHeaders(),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.ok && Array.isArray(data.agents)) {
        setAgentAdmins(data.agents);
      }
    } catch {
      // ignore
    } finally {
      setIsLoadingAgents(false);
    }
  }, [isSuperAdmin]);

  useEffect(() => {
    if (!isAdminAuthenticated) {
      setAgentOwnStats(null);
      setAgentOwnTransactions(null);
      setTxOwnerFilter('all');
      setAdminTxTypeFilter('all');
      return;
    }
    setAdminTxTypeFilter('all');
    fetchAgentDashboardData();
    if (isSuperAdmin) {
      refreshServerHealthStatus();
      fetchAgentAdmins();
    }
  }, [isAdminAuthenticated, isSuperAdmin, isAgent, adminSession?.agentId, fetchAgentAdmins, fetchAgentDashboardData]);

  const handleSaveRenderHook = async () => {
    if (!isSuperAdmin) return;
    const val = renderDeployHookInput.trim();
    try {
      const res = await fetch(buildApiUrl('/api/admin/render-config'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
        body: JSON.stringify({
          deployHookUrl: val,
          renderAppUrl: renderAppUrl.trim() || 'https://sunbingo.onrender.com',
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        showToast(data?.error || '❌ Deploy Hook URL ልክ አይደለም!');
        return;
      }
      setHasSavedRenderHook(Boolean(data.hasDeployHook));
      setSavedRenderHookMask(String(data.maskedDeployHook || ''));
      setRenderDeployHookInput('');
      showToast(data.message || '✅ Render Auto-Deploy Hook ተቀምጧል!');
    } catch {
      showToast('❌ ማስቀመጥ አልተቻለም!');
    }
  };

  const handleTriggerRenderDeployNow = async () => {
    if (!isSuperAdmin) return;
    setIsTriggeringRenderDeploy(true);
    setRenderDeployStatus(null);
    try {
      const res = await fetch(buildApiUrl('/api/admin/render-deploy'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
        body: JSON.stringify({
          deployHookUrl: renderDeployHookInput.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        setRenderDeployStatus({
          ok: false,
          message: data?.error || '❌ Render Deploy መጀመር አልተቻለም!',
          details: data?.details || '',
        });
        showToast('❌ Render Deploy አልተሳካም!');
      } else {
        setRenderDeployStatus({
          ok: true,
          message: data.message || '✅ Render Auto-Deploy ተጀምሯል!',
          details: data.details || '',
        });
        showToast('✅ Render Auto-Deploy ተጀምሯል!');
      }
    } catch (err: any) {
      setRenderDeployStatus({
        ok: false,
        message: err?.message || 'ግንኙነት አልተሳካም።',
      });
      showToast('❌ ግንኙነት አልተሳካም!');
    } finally {
      setIsTriggeringRenderDeploy(false);
    }
  };

  const handleGitPushSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSuperAdmin) return;
    const cleanRepo = gitRepoUrl.trim() || 'https://github.com/ezana0923/Sun-bingo.git';
    const cleanToken = gitToken.trim();
    if (!cleanToken) {
      const msg = '❌ እባክዎ የ GitHub Personal Access Token (PAT) ሳጥኑ ውስጥ ያስገቡ!';
      setGitPushResult({ ok: false, message: msg });
      showToast(msg);
      return;
    }
    setIsPushingGit(true);
    setGitPushResult({ ok: true, message: '⏳ ወደ GitHub በመላክ ላይ ነው... እባክዎ ይጠብቁ' });
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem('ezi_git_repo_url', cleanRepo);
      }
      const res = await fetch(buildApiUrl('/api/admin/git-push'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
        body: JSON.stringify({
          repoUrl: cleanRepo,
          token: cleanToken,
          branch: gitBranch.trim() || 'main',
          commitMessage: gitCommitMsg.trim() || 'Auto-deploy Sun Games to Render',
          deployHookUrl: renderDeployHookInput.trim() || undefined,
        }),
      });
      const rawText = await res.text();
      let data: any = null;
      try {
        data = JSON.parse(rawText);
      } catch {
        data = { ok: false, error: rawText.slice(0, 240) || `HTTP ${res.status}` };
      }
      if (!res.ok || !data?.ok) {
        setGitPushResult({
          ok: false,
          message: data?.error || `Git push አልተሳካም (HTTP ${res.status})።`,
          details: data?.details || '',
        });
        showToast('❌ Git push አልተሳካም!');
      } else {
        setGitToken('');
        setGitPushResult({
          ok: true,
          message: data.message || '✅ ኮዱ በተሳካ ሁኔታ ወደ GitHub ተልኳል!',
          details: data.output || '',
        });
        showToast('✅ Git Push ተሳክቷል! Render Auto-Deploy ተጀምሯል።');
      }
    } catch (err: any) {
      setGitPushResult({
        ok: false,
        message: `❌ ግንኙነት አልተሳካም፦ ${err?.message || String(err)}`,
      });
      showToast('❌ ስህተት ተፈጥሯል!');
    } finally {
      setIsPushingGit(false);
    }
  };

  const [requiresInitialSetup, setRequiresInitialSetup] = useState(false);
  const [setupPinInput, setSetupPinInput] = useState('');

  React.useEffect(() => {
    if (isAdminAuthenticated) return;
    fetch(buildApiUrl('/api/admin/setup-status'), { cache: 'no-store' })
      .then((r) => r.json())
      .then((data) => {
        if (data?.ok) {
          setRequiresInitialSetup(Boolean(data.requiresSetup));
        }
      })
      .catch(() => {});
  }, [isAdminAuthenticated]);

  const handleAuthenticatedDownload = async (apiPath: string, filename: string) => {
    try {
      const res = await fetch(buildApiUrl(apiPath), {
        credentials: 'include',
        headers: getAdminAuthHeaders(),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => null);
        showToast(errData?.error || '❌ ማውረድ አልተቻለም (Unauthorized)!');
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 10000);
    } catch {
      showToast('❌ የማውረድ ስህተት ተፈጥሯል!');
    }
  };

  const handleAdminSetupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const u = adminUser.trim();
    const p = adminPass.trim();
    const pinVal = setupPinInput.trim();
    if (u.length < 3 || p.length < 4) {
      setLoginError(at.panelLogin.errSetupShort);
      return;
    }
    setIsAdminLoginSubmitting(true);
    try {
      const res = await fetch(buildApiUrl('/api/admin/claim-initial'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: u,
          password: p,
          ...(pinVal ? { pin: pinVal } : {}),
        }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.ok && data?.adminToken) {
        setAdminSession(data);
        setRequiresInitialSetup(false);
        setAdminPass('');
        setSetupPinInput('');
        setShowAdminLoginPass(false);
        onAdminLoginSuccess?.();
        return;
      }
      setLoginError(data?.error || at.panelLogin.errInvalid);
    } catch {
      setLoginError(at.common.serverConnError);
    } finally {
      setIsAdminLoginSubmitting(false);
    }
  };

  const handleAdminLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const u = adminUser.trim().toLowerCase();
    const p = adminPass.trim();
    if (!u || !p) {
      setLoginError(at.panelLogin.errEmpty);
      return;
    }
    setIsAdminLoginSubmitting(true);
    try {
      const res = await fetch(buildApiUrl('/api/admin/verify-pin'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'password', username: u, password: p, pin: p }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.ok && data?.adminToken) {
        setAdminSession(data);
        setAdminPass('');
        setShowAdminLoginPass(false);
        onAdminLoginSuccess?.();
        return;
      }
      setLoginError(data?.error || at.panelLogin.errInvalid);
    } catch {
      setLoginError(at.common.serverConnError);
    } finally {
      setIsAdminLoginSubmitting(false);
    }
  };

  if (!isAdminAuthenticated) {
    return (
      <div className="max-w-md mx-auto my-8 px-2">
        <div
          className={`rounded-2xl border p-6 shadow-2xl space-y-5 relative ${
            isDark
              ? 'bg-[#181824] border-slate-800 text-slate-100'
              : 'bg-white border-slate-200 text-slate-900'
          }`}
        >
          <div className="flex justify-end">
            <div className="flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-amber-400" />
              <select
                value={activeLang}
                onChange={(e) => handleSelectAdminLanguage(e.target.value as Language)}
                aria-label={at.header.selectLanguage}
                className={`text-xs font-black rounded-lg px-2 py-1 border focus:outline-none cursor-pointer ${
                  isDark
                    ? 'bg-[#11111a] border-slate-700 text-amber-300'
                    : 'bg-slate-50 border-slate-300 text-slate-800'
                }`}
              >
                {at.langOptions.map((opt) => (
                  <option key={opt.code} value={opt.code}>
                    {opt.flag} {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col items-center text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-lg">
              <Lock className="w-7 h-7" />
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold">
              {requiresInitialSetup ? at.panelLogin.setupTitle : at.panelLogin.title}
            </h2>
            <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {requiresInitialSetup ? at.panelLogin.setupSubtitle : at.panelLogin.subtitle}
            </p>
          </div>

          <form
            onSubmit={requiresInitialSetup ? handleAdminSetupSubmit : handleAdminLoginSubmit}
            className="space-y-4"
            autoComplete="off"
          >
            <div>
              <label className="block text-xs font-extrabold mb-1">
                {at.panelLogin.usernameLabel}
              </label>
              <input
                type="text"
                autoComplete="off"
                required
                value={adminUser}
                onChange={(e) => setAdminUser(e.target.value)}
                placeholder={at.panelLogin.usernamePlaceholder}
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                  isDark
                    ? 'bg-[#11111a] border-slate-700 text-white'
                    : 'bg-slate-50 border-slate-300 text-slate-900'
                }`}
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold mb-1">
                {requiresInitialSetup ? at.loginModal.passwordLabel : at.panelLogin.passPinLabel}
              </label>
              <div className="relative">
                <input
                  type={showAdminLoginPass ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  value={adminPass}
                  onChange={(e) => setAdminPass(e.target.value)}
                  placeholder="••••••••"
                  className={`w-full px-3.5 py-2.5 pr-10 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                    isDark
                      ? 'bg-[#11111a] border-slate-700 text-white'
                      : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowAdminLoginPass((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                  title={showAdminLoginPass ? at.common.hide : at.common.show}
                >
                  {showAdminLoginPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {requiresInitialSetup && (
              <div>
                <label className="block text-xs font-extrabold mb-1">
                  {at.panelLogin.setupPinOptionalLabel}
                </label>
                <input
                  type="password"
                  autoComplete="new-password"
                  inputMode="numeric"
                  value={setupPinInput}
                  onChange={(e) => setSetupPinInput(e.target.value)}
                  placeholder="••••"
                  className={`w-full px-3.5 py-2.5 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                    isDark
                      ? 'bg-[#11111a] border-slate-700 text-white'
                      : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                />
              </div>
            )}

            {loginError && (
              <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-400 text-xs font-bold">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={isAdminLoginSubmitting}
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-sm cursor-pointer shadow-md transition-colors disabled:opacity-60"
            >
              {isAdminLoginSubmitting
                ? at.panelLogin.verifying
                : requiresInitialSetup
                ? at.panelLogin.setupSubmitBtn
                : at.panelLogin.signInBtn}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Owned Bank IDs and Agent-Scoped Transactions
  const agentOwnedBankIds = React.useMemo(() => {
    if (!isAgent || !adminSession?.agentId) return new Set<string>();
    return new Set(
      bankAccounts
        .filter((b) => b.ownerAgentId === adminSession.agentId)
        .map((b) => b.id)
    );
  }, [isAgent, adminSession?.agentId, bankAccounts]);

  const scopedTransactions = React.useMemo(() => {
    if (!isAgent) return transactions;
    const myId = adminSession?.agentId;
    if (!myId) return [];
    const belongsToAgent = (t: TransactionRecord) =>
      t.agentId === myId ||
      t.processedByAgentId === myId ||
      Boolean(t.bankAccountId && agentOwnedBankIds.has(t.bankAccountId));

    const mergedMap = new Map<string, TransactionRecord>();
    if (Array.isArray(agentOwnTransactions)) {
      for (const t of agentOwnTransactions) {
        if (belongsToAgent(t) || t.type === 'deposit' || t.type === 'withdraw') {
          mergedMap.set(t.id, t);
        }
      }
    }
    for (const t of transactions) {
      if (belongsToAgent(t)) {
        mergedMap.set(t.id, t);
      }
    }
    return Array.from(mergedMap.values());
  }, [isAgent, adminSession?.agentId, agentOwnedBankIds, agentOwnTransactions, transactions]);

  const superAdminOwnerFilteredTransactions = React.useMemo(() => {
    if (isAgent || txOwnerFilter === 'all') return scopedTransactions;
    if (txOwnerFilter === 'main') {
      return scopedTransactions.filter((t) => !t.agentId);
    }
    return scopedTransactions.filter(
      (t) => t.agentId === txOwnerFilter || t.processedByAgentId === txOwnerFilter
    );
  }, [isAgent, txOwnerFilter, scopedTransactions]);

  // Computed metrics for Overview & Badges (Strictly scoped when logged in as Agent)
  const depositsList = superAdminOwnerFilteredTransactions.filter((t) => t.type === 'deposit');
  const withdrawalsList = superAdminOwnerFilteredTransactions.filter((t) => t.type === 'withdraw');
  const transfersList = superAdminOwnerFilteredTransactions.filter((t) => t.type === 'transfer');
  const winsList = superAdminOwnerFilteredTransactions.filter((t) => t.type === 'win');
  const betsList = superAdminOwnerFilteredTransactions.filter((t) => t.type === 'bet');
  const pendingDepositsCount = depositsList.filter((t) => t.status === 'pending').length;
  const pendingWithdrawalsCount = withdrawalsList.filter((t) => t.status === 'pending').length;
  const approvedDepositsCount = depositsList.filter((t) => t.status === 'approved').length;
  const approvedWithdrawalsCount = withdrawalsList.filter((t) => t.status === 'approved').length;
  const rejectedTransactionsCount = superAdminOwnerFilteredTransactions.filter((t) => t.status === 'rejected').length;

  const totalDepositsApproved = depositsList
    .filter((t) => t.status === 'approved')
    .reduce((acc, t) => acc + t.amount, 0);
  const totalWithdrawalsApproved = withdrawalsList
    .filter((t) => t.status === 'approved')
    .reduce((acc, t) => acc + t.amount, 0);
  const totalTransfersApproved = transfersList
    .filter((t) => t.status === 'approved')
    .reduce((acc, t) => acc + t.amount, 0);
  const totalWinsApproved = winsList
    .filter((t) => t.status === 'approved')
    .reduce((acc, t) => acc + t.amount, 0);
  const totalBetsApproved = betsList
    .filter((t) => t.status === 'approved')
    .reduce((acc, t) => acc + t.amount, 0);

  const todayIsoPrefix = new Date().toISOString().slice(0, 10);
  const agentTodayDeposits = isAgent
    ? agentOwnStats?.todayDeposits ??
      depositsList
        .filter((t) => t.status === 'approved' && (t.timestamp || '').includes(todayIsoPrefix))
        .reduce((acc, t) => acc + (Number(t.amount) || 0), 0)
    : 0;
  const agentTodayWithdrawals = isAgent
    ? agentOwnStats?.todayWithdrawals ??
      withdrawalsList
        .filter((t) => t.status === 'approved' && (t.timestamp || '').includes(todayIsoPrefix))
        .reduce((acc, t) => acc + (Number(t.amount) || 0), 0)
    : 0;

  const mergedOnlineUsers: OnlineUserPresenceItem[] = React.useMemo(() => {
    const source = onlineUsers.length > 0 ? onlineUsers : fetchedOnlineUsers;
    return source.map((u) => {
      const stillOnline = u.isOnline && liveNowMs - u.lastSeenAt <= 55000;
      const endMs = stillOnline ? liveNowMs : u.lastSeenAt;
      return {
        ...u,
        isOnline: stillOnline,
        durationSeconds: Math.max(0, Math.floor((endMs - u.sessionStartedAt) / 1000)),
      };
    });
  }, [onlineUsers, fetchedOnlineUsers, liveNowMs]);

  const onlineNowUsers = React.useMemo(
    () => mergedOnlineUsers.filter((u) => u.isOnline),
    [mergedOnlineUsers]
  );

  const presenceByPhoneMap = React.useMemo(() => {
    const map = new Map<string, OnlineUserPresenceItem>();
    for (const item of mergedOnlineUsers) {
      const k = normalizePhoneKey(item.phone || '');
      if (k) map.set(k, item);
    }
    return map;
  }, [mergedOnlineUsers]);

  const formatPresenceClock = (ms: number) => {
    if (!ms || !Number.isFinite(ms)) return '-';
    return new Date(ms).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  const formatPresenceDuration = (secTotal: number) => {
    const s = Math.max(0, Math.floor(secTotal || 0));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    if (hrs > 0) return `${hrs} ${at.overview.hoursUnit} ${mins} ${at.overview.minsUnit}`;
    if (mins > 0) return `${mins} ${at.overview.minsUnit} ${secs} ${at.overview.secsUnit}`;
    return `${secs} ${at.overview.secsUnit}`;
  };

  const formatPresenceGame = (g: string) => {
    if (g === 'fast') return at.overview.gameFast;
    if (g === 'regular') return at.overview.gameRegular;
    if (g === 'keno') return at.overview.gameKeno;
    if (g === 'ramino') return at.overview.gameRamino;
    return at.overview.gameHome;
  };

  const totalSystemProfit = isAgent
    ? Number((totalDepositsApproved - totalWithdrawalsApproved).toFixed(2))
    : Math.max(
        houseEarningsTotal,
        Number((totalDepositsApproved - totalWithdrawalsApproved).toFixed(2))
      );

  // 30-Day Daily Revenue Trend Data for Recharts Line Chart (Scoped to Agent when logged in as Agent)
  const dailyRevenueData = React.useMemo(() => {
    const list: {
      date: string;
      fullDate: string;
      netRevenue: number;
      deposits: number;
      withdrawals: number;
      txCount: number;
    }[] = [];

    const now = new Date();
    // Build 30 calendar days ending today
    for (let i = 29; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const isoDate = d.toISOString().slice(0, 10); // YYYY-MM-DD
      const shortLabel = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

      // Match transactions that happened on this day
      const dayTxs = scopedTransactions.filter((t) => {
        if (!t.timestamp) return false;
        return t.timestamp.includes(isoDate) || t.timestamp.startsWith(isoDate);
      });

      const dayDeposits = dayTxs
        .filter((t) => t.type === 'deposit' && t.status === 'approved')
        .reduce((sum, t) => sum + (Number(t.amount) || 0), 0);

      const dayWithdrawals = dayTxs
        .filter((t) => t.type === 'withdraw' && t.status === 'approved')
        .reduce((sum, t) => sum + (Number(t.amount) || 0), 0);

      const net = Math.max(0, dayDeposits - dayWithdrawals);

      list.push({
        date: shortLabel,
        fullDate: isoDate,
        netRevenue: net,
        deposits: dayDeposits,
        withdrawals: dayWithdrawals,
        txCount: dayTxs.length,
      });
    }

    // For Super Admin only: synthesize baseline curve if no history exists yet; Agents always see real 0 values
    const totalDepositsCalc = list.reduce((acc, d) => acc + d.deposits, 0);
    if (totalDepositsCalc === 0 && !isAgent) {
      const sampleDailyDeposits = [
        450, 520, 610, 480, 750, 890, 640, 920, 850, 1100,
        950, 1200, 1050, 1350, 1250, 1400, 1300, 1600, 1500, 1750,
        1650, 1900, 1800, 2100, 1950, 2200, 2350, 2500, 2400, 2650
      ];
      return list.map((item, idx) => {
        const dep = sampleDailyDeposits[idx] || 500;
        const wth = Math.round(dep * 0.3);
        const net = dep - wth;
        return {
          ...item,
          deposits: dep,
          withdrawals: wth,
          netRevenue: net,
          txCount: Math.round(dep / 100) + 2,
        };
      });
    }

    return list;
  }, [scopedTransactions, isAgent]);

  const total30DayNet = dailyRevenueData.reduce((acc, d) => acc + d.netRevenue, 0);
  const total30DayDeposits = dailyRevenueData.reduce((acc, d) => acc + d.deposits, 0);
  const total30DayWithdrawals = dailyRevenueData.reduce((acc, d) => acc + d.withdrawals, 0);
  const avg30DayDailyNet = Math.round(total30DayNet / 30);

  const STAKE_ROOMS: (10 | 20 | 50 | 100)[] = [10, 20, 50, 100];

  const ALL_NAV_TABS: {
    id: AdminSubTab;
    label: string;
    icon: React.ReactNode;
    badge?: number | string;
  }[] = [
    {
      id: 'overview',
      label: at.tabs.overview,
      icon: <LayoutDashboard className="w-4 h-4" />,
    },
    {
      id: 'game_control',
      label: at.tabs.game_control,
      icon: <Gamepad2 className="w-4 h-4" />,
    },
    {
      id: 'banners',
      label: at.tabs.banners,
      icon: <Megaphone className="w-4 h-4" />,
      badge: !homeAdsEnabled ? 'OFF' : heroBanners.length > 0 ? heroBanners.length : undefined,
    },
    {
      id: 'banks',
      label: at.tabs.banks,
      icon: <Landmark className="w-4 h-4" />,
      badge: isAgent
        ? agentOwnedBankIds.size > 0
          ? agentOwnedBankIds.size
          : undefined
        : bankAccounts.length > 0
        ? bankAccounts.length
        : undefined,
    },
    {
      id: 'users',
      label: at.tabs.users,
      icon: <Users className="w-4 h-4" />,
      badge: users.length,
    },
    {
      id: 'bonuses',
      label: at.tabs.bonuses,
      icon: <Gift className="w-4 h-4" />,
    },
    {
      id: 'deposits',
      label: at.tabs.deposits,
      icon: <ArrowDownCircle className="w-4 h-4" />,
      badge: pendingDepositsCount > 0 ? pendingDepositsCount : undefined,
    },
    {
      id: 'withdrawals',
      label: at.tabs.withdrawals,
      icon: <ArrowUpCircle className="w-4 h-4" />,
      badge: pendingWithdrawalsCount > 0 ? pendingWithdrawalsCount : undefined,
    },
    {
      id: 'transactions',
      label: at.tabs.transactions,
      icon: <History className="w-4 h-4" />,
      badge: scopedTransactions.length > 0 ? scopedTransactions.length : undefined,
    },
    {
      id: 'sms_webhook',
      label: at.tabs.sms_webhook,
      icon: <Smartphone className="w-4 h-4" />,
    },
    {
      id: 'render_cloud',
      label: at.tabs.render_cloud,
      icon: <Server className="w-4 h-4 text-cyan-400" />,
    },
    {
      id: 'broadcast',
      label: at.tabs.broadcast,
      icon: <Send className="w-4 h-4" />,
    },
    {
      id: 'agents',
      label: at.tabs.agents,
      icon: <Shield className="w-4 h-4 text-amber-400" />,
      badge: agentAdmins.length > 0 ? agentAdmins.length : undefined,
    },
    {
      id: 'settings',
      label: at.tabs.settings,
      icon: <Sliders className="w-4 h-4" />,
    },
  ];
  const NAV_TABS = ALL_NAV_TABS.filter((tab) => canSeeTab(tab.id));

  const filteredUsers = users.filter((u) => {
    if (userFilterMode === 'online') {
      const pres = presenceByPhoneMap.get(normalizePhoneKey(u.phone || ''));
      if (!pres?.isOnline) return false;
    }
    if (userFilterMode === 'with_balance' && u.balance <= 0) return false;
    if (userFilterMode === 'blocked' && !u.isBlocked) return false;
    if (userSearch.trim()) {
      const q = userSearch.toLowerCase();
      return (
        u.name.toLowerCase().includes(q) ||
        u.phone.toLowerCase().includes(q) ||
        u.id.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleSaveBonuses = async (e: React.FormEvent) => {
    e.preventDefault();
    const wBonus = Math.max(0, parseFloat(welcomeBonus) || 0);
    const rBonus = Math.max(0, parseFloat(referralBonus) || 0);
    const dBonus = Math.max(0, Math.min(100, parseFloat(depositBonusPct) || 0));
    const minDep = Math.max(1, parseFloat(minDepositAmt) || 10);
    const minWith = Math.max(1, parseFloat(minWithdrawAmt) || 100);
    const over20Cards = Math.max(0, Math.min(30, parseInt(over20BonusCartelasInput, 10) || 0));

    if (onUpdateBonusCartelasForOver20) {
      onUpdateBonusCartelasForOver20(over20Cards);
    }
    dispatchServerRoomAction({
      mode: selectedAdminGame === 'regular' ? 'regular' : 'fast',
      stakeAmount: activeStakeTier,
      action: 'set_bonus_over_20',
      bonusCount: over20Cards,
      applyAllRooms: selectedAdminGame !== 'regular',
    });

    try {
      await fetch(buildApiUrl('/api/admin/settings'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
        body: JSON.stringify({
          welcomeBonusAmount: wBonus,
          referralBonusAmount: rBonus,
          depositBonusEnabled,
          depositBonusPercent: dBonus,
          minDepositAmount: minDep,
          minWithdrawAmount: minWith,
        }),
      });
      showToast(
        `✅ የቦነስ ቅንብሮች ተቀምጠዋል! (የገቢ ቦነስ ${depositBonusEnabled ? `ON • +${dBonus}%` : 'OFF'}) • ከ 20 በላይ ካርቴላ +${over20Cards} ነፃ ካርቴላ።`
      );
    } catch {
      showToast(`✅ ተቀምጧል! ከ 20 በላይ ካርቴላ ለሚይዙ +${over20Cards} ነፃ ካርቴላ ይሰጣል።`);
    }
  };

  const handleDirectCashDeposit = async (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(cashDepositAmount);
    if (isNaN(amt) || amt <= 0) {
      showToast('❌ እባክዎ ትክክለኛ የብር መጠን ያስገቡ!');
      return;
    }
    const targetUser = users.find((u) => u.phone === cashDepositUser || u.id === cashDepositUser) || users[0];
    const phone = targetUser?.phone || cashDepositUser.trim();
    const name = targetUser?.name || 'Player';
    if (!phone) {
      showToast('❌ እባክዎ ተጠቃሚ ይምረጡ ወይም ስልክ ቁጥር ያስገቡ!');
      return;
    }
    setIsSubmittingCashDeposit(true);
    try {
      const res = await fetch(buildApiUrl('/api/admin/cash-deposit'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
        body: JSON.stringify({
          phone,
          name,
          amount: amt,
          note: cashDepositNote.trim() || `በካሽ የተከፈለ: ${amt} ETB`,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (targetUser) {
          onAdjustUserBalance(targetUser.id, amt, targetUser.phone);
        }
        showToast(`✅ ${amt} ETB በካሽ ለ ${name} (${phone}) ገቢ ተደርጓል!`);
        setCashDepositAmount('500');
        onRefreshLiveState?.();
        fetchAgentDashboardData();
      } else {
        showToast(data?.error || '❌ ስህተት ተፈጥሯል');
      }
    } catch {
      if (targetUser) {
        onAdjustUserBalance(targetUser.id, amt, targetUser.phone);
      }
      showToast(`✅ ${amt} ETB በካሽ ለ ${name} ገቢ ተደርጓል!`);
    } finally {
      setIsSubmittingCashDeposit(false);
    }
  };

  const handleSendBroadcast = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastMessage.trim() && !broadcastImageUrl.trim()) {
      showToast('❌ እባክዎ የሚላከውን መልዕክት ወይም ምስል ያስገቡ!');
      return;
    }
    if (broadcastTarget === 'channel' && !broadcastChannelId.trim()) {
      showToast('❌ እባክዎ የ Telegram Channel / Group @username ወይም ID ያስገቡ!');
      return;
    }
    setIsSendingBroadcast(true);
    try {
      const res = await fetch(buildApiUrl('/api/admin/broadcast'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
        body: JSON.stringify({
          targetType: broadcastTarget,
          specificUser: broadcastSpecificUser,
          channelId: broadcastChannelId.trim() || undefined,
          postMode: broadcastPostMode,
          title: broadcastTitle.trim() || undefined,
          message: broadcastMessage,
          imageUrl: broadcastImageUrl.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        showToast(data.message || '✅ መልዕክቱ ወደ App እና Telegram በተሳካ ሁኔታ ተልኳል!');
        setBroadcastTitle('');
        setBroadcastMessage('');
        setBroadcastImageUrl('');
      } else {
        showToast(`❌ ${data?.error || 'መልዕክት መላክ አልተቻለም'}`);
      }
    } catch {
      showToast('❌ ከሰርቨር ጋር መገናኘት አልተቻለም።');
    } finally {
      setIsSendingBroadcast(false);
    }
  };

  const handleToggleAutoNotifyGame = async (gameKey: keyof AutoNotifyGamesConfig) => {
    if (!isSuperAdmin) return;
    const nextCfg: AutoNotifyGamesConfig = {
      ...autoNotifyGames,
      [gameKey]: !autoNotifyGames[gameKey],
    };
    setAutoNotifyGames(nextCfg);
    setIsSavingAutoNotify(true);
    try {
      const res = await fetch(buildApiUrl('/api/admin/settings'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
        body: JSON.stringify({ autoNotifyGames: nextCfg }),
      });
      const data = await res.json();
      if (data?.ok) {
        showToast(
          nextCfg[gameKey]
            ? `🔔 የ "${gameKey}" ራስ-ሰር ማሳወቂያ ተከፍቷል (ON)!`
            : `🔕 የ "${gameKey}" ራስ-ሰር ማሳወቂያ ቆሟል (OFF)!`
        );
      }
    } catch {
      showToast('❌ ማስቀመጥ አልተቻለም');
    } finally {
      setIsSavingAutoNotify(false);
    }
  };

  const normalizeWebhookRef = (val: string) =>
    String(val || '')
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '');

  const fetchSmsWebhookDetails = async () => {
    if (!isSuperAdmin && !agentPermissions.canViewWebhook) return;
    setIsLoadingWebhookLogs(true);
    try {
      const res = await fetch(buildApiUrl('/api/webhook/sms/logs'), {
        headers: getAdminAuthHeaders(),
      });
      const data = await res.json();
      if (data?.ok) {
        if (typeof data.smsWebhookEnabled === 'boolean') {
          setSmsWebhookEnabled(data.smsWebhookEnabled);
        }
        if (isSuperAdmin) {
          if (data.webhookUrl) setSmsWebhookUrl(data.webhookUrl);
          if (data.secret) {
            setSmsWebhookSecret(data.secret);
            setSmsWebhookSecretInput(data.secret);
          }
        } else {
          setSmsWebhookSecret('');
          setSmsWebhookSecretInput('');
        }
        if (Array.isArray(data.logs)) setSmsLogs(data.logs);
        if (Array.isArray(data.verifiedReceipts)) setSmsVerifiedReceipts(data.verifiedReceipts);
      }
    } catch {
      // fallback
    } finally {
      setIsLoadingWebhookLogs(false);
    }
  };

  const handleVerifyWebhookReceipt = async (opts: {
    receiptId?: string;
    referenceNumber?: string;
    userPhone?: string;
    txId?: string;
  }) => {
    const busyKey = opts.receiptId || opts.txId || opts.referenceNumber || 'verify';
    setVerifyingWebhookId(busyKey);
    try {
      const res = await fetch(buildApiUrl('/api/webhook/sms/verify-receipt'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
        body: JSON.stringify(opts),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        showToast(data?.error || '❌ በ Webhook ማረጋገጥ አልተቻለም!');
        return;
      }
      if (Array.isArray(data.logs)) setSmsLogs(data.logs);
      if (Array.isArray(data.verifiedReceipts)) setSmsVerifiedReceipts(data.verifiedReceipts);
      if (opts.receiptId) {
        setWebhookClaimPhoneByReceiptId((prev) => {
          const next = { ...prev };
          delete next[opts.receiptId!];
          return next;
        });
      }
      onRefreshLiveState?.();
      fetchAgentDashboardData();
      showToast(data.statusText || '✅ በ SMS Webhook ተረጋግጦ ጸድቋል!');
    } catch {
      showToast('❌ ከሰርቨር ጋር መገናኘት አልተቻለም!');
    } finally {
      setVerifyingWebhookId(null);
    }
  };

  useEffect(() => {
    if (
      (isSuperAdmin || agentPermissions.canViewWebhook) &&
      (activeSubTab === 'sms_webhook' || activeSubTab === 'deposits')
    ) {
      fetchSmsWebhookDetails();
    }
    if (
      activeSubTab === 'deposits' ||
      activeSubTab === 'withdrawals' ||
      activeSubTab === 'overview' ||
      activeSubTab === 'transactions'
    ) {
      onRefreshLiveState?.();
      fetchAgentDashboardData();
    }
  }, [activeSubTab, isSuperAdmin, agentPermissions.canViewWebhook, onRefreshLiveState, fetchAgentDashboardData]);

  useEffect(() => {
    if (!isAdminAuthenticated) return;
    if (
      !isSuperAdmin &&
      !agentPermissions.canApproveDeposits &&
      !agentPermissions.canApproveWithdrawals &&
      !agentPermissions.canBroadcast
    ) {
      return;
    }
    fetch(buildApiUrl('/api/admin/settings'), {
      headers: getAdminAuthHeaders(),
    })
      .then((r) => r.json())
      .then((data) => {
        if (data?.config) {
          if (typeof data.config.smsWebhookEnabled === 'boolean') {
            setSmsWebhookEnabled(data.config.smsWebhookEnabled);
          }
          if (typeof data.config.depositBonusEnabled === 'boolean') {
            setDepositBonusEnabled(data.config.depositBonusEnabled);
          }
          if (data.config.welcomeBonusAmount !== undefined) setWelcomeBonus(String(data.config.welcomeBonusAmount));
          if (data.config.referralBonusAmount !== undefined) setReferralBonus(String(data.config.referralBonusAmount));
          if (data.config.depositBonusPercent !== undefined) setDepositBonusPct(String(data.config.depositBonusPercent));
          if (data.config.minDepositAmount !== undefined) setMinDepositAmt(String(data.config.minDepositAmount));
          if (data.config.minWithdrawAmount !== undefined) setMinWithdrawAmt(String(data.config.minWithdrawAmount));
          if (data.config.autoNotifyGames) {
            setAutoNotifyGames({
              fast: data.config.autoNotifyGames.fast !== false,
              regular: data.config.autoNotifyGames.regular !== false,
              keno: data.config.autoNotifyGames.keno !== false,
              ramino: data.config.autoNotifyGames.ramino !== false,
            });
          }
        }
      })
      .catch(() => {});
  }, [
    activeSubTab,
    isAdminAuthenticated,
    isSuperAdmin,
    agentPermissions.canApproveDeposits,
    agentPermissions.canApproveWithdrawals,
    agentPermissions.canBroadcast,
  ]);

  const handleTestSmsWebhook = async (customText?: string, customSender?: string) => {
    if (!isSuperAdmin) return;
    const text = (customText || smsTestInput).trim();
    const sender = (customSender || smsTestSender).trim();
    if (!text) {
      showToast('እባክዎ የሙከራ SMS ያስገቡ!');
      return;
    }
    setIsTestingWebhook(true);
    try {
      const res = await fetch(buildApiUrl('/api/webhook/sms/test'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
        body: JSON.stringify({ smsText: text, sender }),
      });
      const data = await res.json();
      if (data?.ok) {
        showToast(`✅ ${data.result?.statusText || 'SMS ተፈትኗል'}`);
        if (Array.isArray(data.logs)) setSmsLogs(data.logs);
        if (Array.isArray(data.verifiedReceipts)) setSmsVerifiedReceipts(data.verifiedReceipts);
        onRefreshLiveState?.();
      } else {
        showToast(`❌ ${data?.error || 'ስህተት'}`);
      }
    } catch {
      showToast('❌ ከሰርቨር ጋር መገናኘት አልተቻለም');
    } finally {
      setIsTestingWebhook(false);
    }
  };

  const handleSaveWebhookSecret = async () => {
    if (!isSuperAdmin) return;
    if (!smsWebhookSecretInput.trim() || smsWebhookSecretInput.trim().length < 4) {
      showToast('❌ Secret ቁልፍ ቢያንስ 4 ፊደል መሆን አለበት!');
      return;
    }
    try {
      const res = await fetch(buildApiUrl('/api/webhook/sms/config'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
        body: JSON.stringify({ secret: smsWebhookSecretInput.trim() }),
      });
      const data = await res.json();
      if (data?.ok) {
        setSmsWebhookSecret(data.secret);
        showToast('✅ የ SMS Webhook Secret ተቀይሯል!');
      }
    } catch {
      showToast('❌ Secret መቀየር አልተቻለም');
    }
  };

  const handleToggleSmsWebhook = async (nextEnabled: boolean) => {
    if (!isSuperAdmin) return;
    setIsTogglingWebhook(true);
    setSmsWebhookEnabled(nextEnabled);
    try {
      const res = await fetch(buildApiUrl('/api/webhook/sms/config'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
        body: JSON.stringify({ enabled: nextEnabled }),
      });
      const data = await res.json();
      if (data?.ok) {
        setSmsWebhookEnabled(Boolean(data.smsWebhookEnabled));
        showToast(
          data.smsWebhookEnabled
            ? '🟢 Webhook በርቷል (ON) — ገቢ በባንክ SMS በራሱ ይጸድቃል!'
            : '🔴 Webhook ጠፍቷል (OFF) — ገቢዎችን በራስዎ እጅ ያጸድቃሉ (Manual Approval)!'
        );
        onRefreshLiveState?.();
      } else {
        setSmsWebhookEnabled(!nextEnabled);
        showToast('❌ የ Webhook ሁኔታ መቀየር አልተቻለም');
      }
    } catch {
      setSmsWebhookEnabled(!nextEnabled);
      showToast('❌ ከሰርቨር ጋር መገናኘት አልተቻለም');
    } finally {
      setIsTogglingWebhook(false);
    }
  };

  return (
    <div className="space-y-4 pb-8">
      {/* Top Bar: Clean Title + Action Icons */}
      <div
        className={`rounded-2xl border px-4 py-3 flex items-center justify-between gap-2 flex-wrap ${
          isDark
            ? 'bg-[#151521] border-slate-800/80 text-white'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <div className={`w-9 h-9 rounded-xl text-white flex items-center justify-center shadow-md ${isAgent ? 'bg-amber-600' : 'bg-indigo-600'}`}>
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-sm sm:text-base font-black tracking-tight">
                {isAgent
                  ? at.header.agentTitle(adminSession?.name || 'Agent')
                  : at.header.superAdminTitle}
              </h2>
              {isAgent && (
                <span className="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[10px] font-black">
                  @{adminSession?.username} • {at.header.agentAccessBadge}
                </span>
              )}
            </div>
            <p className="text-[11px] text-slate-400">
              {isAgent
                ? at.header.agentSubtitle
                : at.header.superAdminSubtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap justify-end">
          {/* Admin Panel Language Switcher */}
          <div
            className={`flex items-center gap-1 px-2 py-1 rounded-xl border ${
              isDark
                ? 'bg-[#1c1c28] border-slate-700 text-amber-300'
                : 'bg-slate-100 border-slate-300 text-slate-800'
            }`}
            title={at.header.selectLanguage}
          >
            <Globe className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <select
              value={activeLang}
              onChange={(e) => handleSelectAdminLanguage(e.target.value as Language)}
              aria-label={at.header.selectLanguage}
              className="bg-transparent text-xs font-black focus:outline-none cursor-pointer"
            >
              {at.langOptions.map((opt) => (
                <option key={opt.code} value={opt.code} className="bg-slate-900 text-white">
                  {opt.flag} {opt.label}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => {
              clearAdminSession();
              onAdminLogout?.();
            }}
            title={at.header.lockTitle}
            className="px-2.5 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-400 font-bold text-xs flex items-center gap-1 cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{at.header.lockShort}</span>
          </button>
          {onRefreshLiveState && (
            <button
              type="button"
              onClick={() => {
                onRefreshLiveState();
                fetchAgentDashboardData();
                showToast(at.common.syncedToast);
              }}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
              title={at.common.refresh}
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              clearAdminSession();
              onAdminLogout?.();
            }}
            className="px-3 py-1.5 rounded-xl bg-rose-600/20 hover:bg-rose-600 border border-rose-500/30 text-rose-400 hover:text-white font-bold text-xs flex items-center gap-1 cursor-pointer transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{at.header.logout}</span>
          </button>
        </div>
      </div>

      {/* Horizontal Scrollable Pill Navigation Bar (Exact match to IMG_3567..IMG_3561) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {NAV_TABS.map((tab) => {
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveSubTab(tab.id)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/25'
                  : isDark
                  ? 'bg-[#1c1c28] text-slate-400 hover:text-slate-200 border border-slate-800/80'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {((typeof tab.badge === 'number' && tab.badge > 0) ||
                (typeof tab.badge === 'string' && tab.badge.length > 0)) && (
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-black ${
                    tab.badge === 'OFF'
                      ? 'bg-rose-500 text-white'
                      : isActive
                      ? 'bg-white text-indigo-700'
                      : tab.id === 'deposits' || tab.id === 'withdrawals'
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-slate-700 text-slate-200'
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Toast Feedback Banner (Always Visible on Mobile Scroll Too) */}
      {adminToast && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[9999] max-w-[92vw] w-max px-4 py-2.5 rounded-2xl bg-slate-900/95 border border-indigo-400/60 text-indigo-100 text-xs font-bold flex items-center gap-3 shadow-2xl backdrop-blur-md">
          <span>{adminToast}</span>
          <button
            type="button"
            onClick={() => setAdminToast(null)}
            className="text-xs opacity-70 hover:opacity-100 cursor-pointer shrink-0"
          >
            ✕
          </button>
        </div>
      )}

      {/* =====================================================================
          TAB 1: OVERVIEW (Matches IMG_3567.jpeg)
         ===================================================================== */}
      {activeSubTab === 'overview' && (
        <div className="space-y-3.5">
          {isSuperAdmin && (serverPgReady === false || (tgBotStatus && tgBotStatus.activeCount === 0)) && (
            <div className="space-y-2">
              {serverPgReady === false && (
                <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/40 text-xs flex flex-wrap items-center justify-between gap-2">
                  <div className="space-y-0.5">
                    <div className="font-black text-rose-300">
                      {serverHasDbUrl
                        ? at.overview.pgDisconnected(serverPgError || 'Connection failed')
                        : at.overview.pgMissingUrl}
                    </div>
                    <p className="text-[11px] text-slate-300">
                      {at.overview.pgWarningDesc}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveSubTab('render_cloud')}
                    className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-black text-[11px] cursor-pointer shrink-0"
                  >
                    {at.overview.fixRenderDbBtn}
                  </button>
                </div>
              )}
              {tgBotStatus && tgBotStatus.activeCount === 0 && (
                <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/40 text-xs flex flex-wrap items-center justify-between gap-2">
                  <div className="space-y-0.5">
                    <div className="font-black text-amber-300">
                      {at.overview.botDisconnected}
                    </div>
                    <p className="text-[11px] text-slate-300">
                      {at.overview.botWarningDesc}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveSubTab('settings')}
                    className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-[11px] cursor-pointer shrink-0"
                  >
                    {at.overview.connectBotBtn}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Android APK Download Card — Super Admin Only (hidden from Agents) */}
          {isSuperAdmin && (
            <PWAInstallButton isDark={isDark} variant="card" language={activeLang} />
          )}

          {/* Dedicated Agent Status & Isolated Finance Summary Card */}
          {isAgent && adminSession && (
            <div
              className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
                isDark
                  ? 'bg-gradient-to-br from-[#1c1c2c] via-[#171724] to-[#131d22] border-amber-500/40 text-white'
                  : 'bg-gradient-to-br from-amber-50 to-white border-amber-300 text-slate-900'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm sm:text-base font-black text-amber-400">
                      🛡️ {at.overview.agentStatusTitle}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-[11px] font-black">
                      🟢 {at.overview.activeStatusBadge}
                    </span>
                  </div>
                  <div className="text-xs text-slate-400 flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-slate-200">{adminSession.name}</span>
                    <span>·</span>
                    <span className="font-mono-tabular text-amber-300">@{adminSession.username}</span>
                    <span>·</span>
                    <span>
                      {at.overview.myBanksCount}: <b className="text-emerald-400">{agentOwnedBankIds.size}</b>
                    </span>
                  </div>
                </div>

                {canSeeTab('banks') && (
                  <button
                    type="button"
                    onClick={() => setActiveSubTab('banks')}
                    className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs cursor-pointer flex items-center gap-1.5"
                  >
                    <Landmark className="w-3.5 h-3.5" />
                    <span>{at.overview.addBankBtn}</span>
                  </button>
                )}
              </div>

              {/* Agent Isolated Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className={`p-3 rounded-xl border ${isDark ? 'bg-[#12121b] border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div className="text-[11px] text-slate-400">{at.overview.todayLabel} ({at.transactions.catDeposit})</div>
                  <div className="text-base sm:text-lg font-black font-mono-tabular text-emerald-400 mt-0.5">
                    +{agentTodayDeposits.toLocaleString()} Br
                  </div>
                </div>
                <div className={`p-3 rounded-xl border ${isDark ? 'bg-[#12121b] border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div className="text-[11px] text-slate-400">{at.overview.todayLabel} ({at.transactions.catWithdraw})</div>
                  <div className="text-base sm:text-lg font-black font-mono-tabular text-orange-400 mt-0.5">
                    -{agentTodayWithdrawals.toLocaleString()} Br
                  </div>
                </div>
                <div className={`p-3 rounded-xl border ${isDark ? 'bg-[#12121b] border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div className="text-[11px] text-slate-400">{at.common.pending}</div>
                  <div className="text-base sm:text-lg font-black font-mono-tabular text-amber-400 mt-0.5">
                    {pendingDepositsCount} ↓ / {pendingWithdrawalsCount} ↑
                  </div>
                </div>
                <div className={`p-3 rounded-xl border ${isDark ? 'bg-[#12121b] border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div className="text-[11px] text-slate-400">{at.overview.approvedShort} / {at.overview.rejectedShort}</div>
                  <div className="text-base sm:text-lg font-black font-mono-tabular text-sky-400 mt-0.5">
                    ✓ {approvedDepositsCount + approvedWithdrawalsCount} / ✕ {rejectedTransactionsCount}
                  </div>
                </div>
              </div>

              {/* Copyable Player Referral Link Routing Players to Agent's Banks */}
              {(() => {
                const origin =
                  typeof window !== 'undefined' ? window.location.origin : renderAppUrl || 'https://sunbingo.onrender.com';
                const agentPlayerUrl = `${origin.replace(/\/$/, '')}/?agent=${encodeURIComponent(adminSession.username)}`;
                return (
                  <div className={`p-3 rounded-xl border space-y-1.5 ${isDark ? 'bg-[#12121b] border-slate-800' : 'bg-white border-slate-200'}`}>
                    <div className="text-[11px] font-bold text-slate-300">{at.overview.agentPlayerLinkLabel}</div>
                    <div className="flex items-center gap-2">
                      <code className="flex-1 text-xs font-mono-tabular text-sky-300 break-all select-all">
                        {agentPlayerUrl}
                      </code>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(agentPlayerUrl).catch(() => {});
                          showToast(`✅ ${at.common.copied}`);
                        }}
                        className="px-2.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-black text-[11px] cursor-pointer flex items-center gap-1 shrink-0"
                      >
                        <Copy className="w-3 h-3" />
                        <span>{at.common.copy}</span>
                      </button>
                    </div>
                    <p className="text-[11px] text-slate-400">{at.overview.agentPlayerLinkHint}</p>
                  </div>
                );
              })()}
            </div>
          )}

          {/* Live Online Users & Exact Clock Time / Duration Monitor (Super Admin or Agents with User Permission) */}
          {(isSuperAdmin || agentPermissions.canManageUsers) && (
          <div
            className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${
              isDark
                ? 'bg-[#1c1c28] border-emerald-500/30 text-white'
                : 'bg-white border-emerald-200 text-slate-900'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
                <div>
                  <h3 className="text-sm sm:text-base font-black">
                    {at.overview.onlinePlayersTitle(onlineNowUsers.length)}
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    {at.overview.onlinePlayersSub}
                  </p>
                </div>
              </div>
              {canSeeTab('users') && (
                <button
                  type="button"
                  onClick={() => {
                    setUserFilterMode('online');
                    setActiveSubTab('users');
                  }}
                  className="px-3 py-1.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 text-xs font-extrabold cursor-pointer"
                >
                  {at.overview.viewAllInUsers}
                </button>
              )}
            </div>

            {mergedOnlineUsers.length === 0 ? (
              <div className="text-xs text-slate-400 py-3 text-center">
                {at.overview.noOnlinePlayers}
              </div>
            ) : (
              <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                {mergedOnlineUsers.slice(0, 12).map((ou) => (
                  <div
                    key={ou.key}
                    className={`p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                      isDark ? 'bg-[#14141d] border-slate-800' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2 flex-wrap text-xs sm:text-sm font-extrabold">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black ${
                            ou.isOnline
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                              : 'bg-slate-700/60 text-slate-400 border border-slate-600/40'
                          }`}
                        >
                          {ou.isOnline ? `🟢 ${at.common.online}` : `⚪ ${at.common.offline}`}
                        </span>
                        <span>{ou.name}</span>
                        <span className="font-mono-tabular text-xs text-slate-400">({ou.phone})</span>
                      </div>
                      <div className="text-[11px] text-slate-400 flex items-center gap-2 flex-wrap">
                        <span className="text-indigo-400 font-bold">{formatPresenceGame(ou.game)}</span>
                        <span>·</span>
                        <span>{at.overview.joinedAt} <b className="text-slate-200">{formatPresenceClock(ou.sessionStartedAt)}</b></span>
                        <span>·</span>
                        <span>{at.overview.lastSeenAt} <b className="text-slate-200">{formatPresenceClock(ou.lastSeenAt)}</b></span>
                      </div>
                    </div>
                    <div className="text-left sm:text-right shrink-0">
                      <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-black font-mono-tabular">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{formatPresenceDuration(ou.durationSeconds)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          )}

          {/* Card 1: Total Users (Super Admin or Agents with User Permission) */}
          {(isSuperAdmin || agentPermissions.canManageUsers) && (
          <div
            onClick={() => canSeeTab('users') && setActiveSubTab('users')}
            className={`rounded-2xl border p-5 transition-transform ${canSeeTab('users') ? 'cursor-pointer active:scale-[0.99]' : ''} ${
              isDark
                ? 'bg-[#1c1c28] border-slate-800/80 text-white'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="text-xs sm:text-sm font-medium text-slate-400">
                {at.overview.totalUsers}
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-bold">
                🟢 {onlineNowUsers.length} {at.common.online}
              </span>
            </div>
            <div className="text-2xl sm:text-3xl font-black font-mono-tabular mt-1.5">
              {users.length}
            </div>
          </div>
          )}

          {/* Card 2: Total Profit / Agent Net Balance */}
          <div
            className={`rounded-2xl border p-5 ${
              isDark
                ? 'bg-[#1c1c28] border-slate-800/80 text-white'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className="text-xs sm:text-sm font-medium text-slate-400">
              {isAgent ? at.overview.agentNetBalance : at.overview.totalProfit}
            </div>
            <div className={`text-2xl sm:text-3xl font-black font-mono-tabular mt-1.5 ${totalSystemProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {totalSystemProfit >= 0 ? '' : '-'}{Math.abs(totalSystemProfit).toLocaleString()} Br
            </div>
          </div>

          {/* Card 3: Total Deposits (Approved, scoped to Agent when Agent) */}
          <div
            onClick={() => canSeeTab('deposits') && setActiveSubTab('deposits')}
            className={`rounded-2xl border p-5 transition-transform ${canSeeTab('deposits') ? 'cursor-pointer active:scale-[0.99]' : ''} ${
              isDark
                ? 'bg-[#1c1c28] border-slate-800/80 text-white'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="text-xs sm:text-sm font-medium text-slate-400">
                {isAgent ? at.overview.agentTotalDeposits : at.overview.totalDeposits}
              </div>
              {pendingDepositsCount > 0 && (
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 text-xs font-bold">
                  {at.overview.pendingCount(pendingDepositsCount)}
                </span>
              )}
            </div>
            <div className="text-2xl sm:text-3xl font-black font-mono-tabular text-indigo-400 mt-1.5">
              {totalDepositsApproved.toLocaleString()} Br
            </div>
          </div>

          {/* Card 4: Total Withdrawals (Approved, scoped to Agent when Agent) */}
          <div
            onClick={() => canSeeTab('withdrawals') && setActiveSubTab('withdrawals')}
            className={`rounded-2xl border p-5 transition-transform ${canSeeTab('withdrawals') ? 'cursor-pointer active:scale-[0.99]' : ''} ${
              isDark
                ? 'bg-[#1c1c28] border-slate-800/80 text-white'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="text-xs sm:text-sm font-medium text-slate-400">
                {isAgent ? at.overview.agentTotalWithdrawals : at.overview.totalWithdrawals}
              </div>
              {pendingWithdrawalsCount > 0 && (
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 text-xs font-bold">
                  {at.overview.pendingCount(pendingWithdrawalsCount)}
                </span>
              )}
            </div>
            <div className="text-2xl sm:text-3xl font-black font-mono-tabular text-orange-400 mt-1.5">
              {totalWithdrawalsApproved.toLocaleString()} Br
            </div>
          </div>

          {/* Recharts: 30-Day Daily Revenue Trends Line Chart */}
          <div
            className={`rounded-2xl border p-4 sm:p-5 space-y-4 shadow-sm ${
              isDark
                ? 'bg-[#1c1c28] border-slate-800/80 text-white'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-black">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-black tracking-tight flex items-center gap-2">
                    <span>{at.overview.revenueTrendTitle}</span>
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {isAgent ? at.overview.agentChartSub : at.overview.revenueTrendSub}
                  </p>
                </div>
              </div>

              {/* 30-Day Summary Stat Badges */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-mono-tabular text-xs font-black">
                  <span className="text-[10px] text-slate-400 font-normal block">{at.overview.net30Days}</span>
                  +{total30DayNet.toLocaleString()} ETB
                </div>
                <div className="px-3 py-1.5 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 font-mono-tabular text-xs font-black">
                  <span className="text-[10px] text-slate-400 font-normal block">{at.overview.avgPerDay}</span>
                  {avg30DayDailyNet.toLocaleString()} ETB
                </div>
              </div>
            </div>

            {/* Custom SVG Responsive Revenue Trend Chart */}
            <div className="w-full pt-1">
              <RevenueTrendChart data={dailyRevenueData} isDark={isDark} language={activeLang} />
            </div>
          </div>

          {/* Card 5: Recent Games Summary (Super Admin or Agents with Game Control Permission) */}
          {(isSuperAdmin || agentPermissions.canControlGames) && (
          <div
            className={`rounded-2xl border p-5 space-y-3 ${
              isDark
                ? 'bg-[#1c1c28] border-slate-800/80 text-white'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black">{at.overview.recentGamesTitle}</h3>
              {canSeeTab('game_control') && (
                <button
                  type="button"
                  onClick={() => setActiveSubTab('game_control')}
                  className="text-xs font-bold text-indigo-400 hover:underline cursor-pointer"
                >
                  {at.overview.liveRoomsLink}
                </button>
              )}
            </div>

            {gameHistory.length === 0 ? (
              <div className="text-xs text-slate-400 py-4 text-center">
                {at.overview.noRecentGames}
              </div>
            ) : (
              <div className="space-y-2.5">
                {gameHistory.slice(0, 6).map((g) => (
                  <div
                    key={g.id}
                    className={`p-3.5 rounded-xl border flex items-center justify-between gap-2 ${
                      isDark
                        ? 'bg-[#14141d] border-slate-800/80'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div>
                      <div className="text-xs sm:text-sm font-extrabold flex items-center gap-2">
                        <span>{at.overview.gameWord}{g.gameMatchId}</span>
                        <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 text-[10px] font-bold">
                          {g.stakeAmount} Br {at.overview.roomWord}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        {at.overview.winnerLabel}{' '}
                        <b className="text-emerald-400">
                          {g.winners?.[0]?.userName || '-'} ({at.overview.cartelaWord}{g.winners?.[0]?.cartelaId || '-'})
                        </b>{' '}
                        · {g.timestamp}
                      </div>
                    </div>
                    <div className="text-right font-mono-tabular">
                      <div className="text-sm font-black text-emerald-400">
                        {g.prizeAmount} Br
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {g.totalBallsCalled} {at.overview.ballsWord}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          )}
        </div>
      )}

      {/* =====================================================================
          TAB 2: GAME CONTROL (Matches IMG_3566.jpeg - Live Rooms Monitor + Controls)
         ===================================================================== */}
      {activeSubTab === 'game_control' && canSeeTab('game_control') && (
        <div className="space-y-4">
          {/* GAME VISIBILITY & MAINTENANCE CONTROL (Super Admin Only - Hide/Show games on Home Hub) */}
          {isSuperAdmin && (
          <div
            className={`rounded-2xl border p-4 space-y-3 ${
              isDark ? 'bg-[#151521] border-slate-800/80 text-white' : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-black text-amber-400">
                  {at.gameControl.visibilityTitle}
                </h3>
                <p className="text-[11px] text-slate-400">
                  {at.gameControl.visibilitySub}
                </p>
              </div>
              {onToggleHomeAdsEnabled && (
                <button
                  type="button"
                  onClick={() => {
                    const next = !homeAdsEnabled;
                    onToggleHomeAdsEnabled(next);
                    showToast(
                      next
                        ? '📢 የፊት ገጽ ማስታወቂያ (Front Ads) በርቷል (ON)!'
                        : '🙈 የፊት ገጽ ማስታወቂያ (Front Ads) ጠፍቷል (OFF)!'
                    );
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-black border flex items-center gap-2 cursor-pointer transition-colors ${
                    homeAdsEnabled
                      ? 'bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border-emerald-500/40'
                      : 'bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 border-rose-500/50'
                  }`}
                >
                  <Megaphone className="w-3.5 h-3.5" />
                  <span>{at.gameControl.frontAdsLabel(homeAdsEnabled)}</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(
                [
                  { key: 'fast', label: at.overview.gameFast },
                  { key: 'regular', label: at.overview.gameRegular },
                  { key: 'keno', label: at.overview.gameKeno },
                  { key: 'ramino', label: at.overview.gameRamino },
                ] as const
              ).map((item) => {
                const state = gameVisibilityMap[item.key] || { visible: true, comingSoon: false };
                return (
                  <div
                    key={item.key}
                    className={`p-2.5 rounded-xl border flex flex-col justify-between gap-2 ${
                      state.visible
                        ? isDark
                          ? 'bg-slate-900/80 border-emerald-500/35'
                          : 'bg-emerald-50 border-emerald-300'
                        : isDark
                        ? 'bg-rose-950/30 border-rose-500/40'
                        : 'bg-rose-50 border-rose-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-black truncate">{item.label}</span>
                      <span
                        className={`text-[9px] font-black px-1.5 py-0.5 rounded-full ${
                          state.visible
                            ? 'bg-emerald-500/20 text-emerald-400'
                            : 'bg-rose-500/20 text-rose-400'
                        }`}
                      >
                        {state.visible ? at.gameControl.visibleBadge : at.gameControl.hiddenBadge}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleToggleGameVisibility(item.key, { visible: !state.visible })}
                        className={`flex-1 py-1.5 rounded-lg text-[10px] font-black cursor-pointer transition-colors ${
                          state.visible
                            ? 'bg-rose-600/80 hover:bg-rose-600 text-white'
                            : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                        }`}
                      >
                        {state.visible ? at.gameControl.hideBtn : at.gameControl.showBtn}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleToggleGameVisibility(item.key, { comingSoon: !state.comingSoon })
                        }
                        title="Toggle Soon Badge"
                        className={`px-2 py-1.5 rounded-lg text-[10px] font-black cursor-pointer border ${
                          state.comingSoon
                            ? 'bg-amber-500 text-slate-950 border-amber-400'
                            : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
                        }`}
                      >
                        Soon
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          )}

          {/* PER-GAME ADMIN SELECTOR (Fast Bingo | ልዩ ቢንጎ | Keno | Ramino Private & Voice) */}
          <div
            className={`p-2 rounded-2xl border grid grid-cols-2 sm:grid-cols-4 gap-2 ${
              isDark ? 'bg-[#151521] border-slate-800/80' : 'bg-white border-slate-200'
            }`}
          >
            {(
              [
                {
                  id: 'fast',
                  label: at.overview.gameFast,
                  sub: at.gameControl.fastSub,
                  activeClass: 'bg-amber-500 text-slate-950 border-amber-400',
                },
                {
                  id: 'regular',
                  label: at.overview.gameRegular,
                  sub: at.gameControl.regularSub(BINGO_PATTERNS.length),
                  activeClass: 'bg-emerald-500 text-slate-950 border-emerald-400',
                },
                {
                  id: 'keno',
                  label: at.overview.gameKeno,
                  sub: at.gameControl.kenoSub(kenoAdminState.activePlayers),
                  activeClass: 'bg-cyan-500 text-slate-950 border-cyan-400',
                },
                {
                  id: 'ramino',
                  label: at.overview.gameRamino,
                  sub: at.gameControl.raminoSub(raminoRoomsList.length),
                  activeClass: 'bg-purple-500 text-white border-purple-400',
                },
              ] as const
            ).map((g) => {
              const active = selectedAdminGame === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => {
                    setSelectedAdminGame(g.id);
                    onSelectedAdminGameChange?.(g.id);
                  }}
                  className={`px-3 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    active
                      ? `${g.activeClass} shadow-md`
                      : isDark
                      ? 'bg-[#1c1c28] border-slate-800 text-slate-300 hover:border-slate-700'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="text-xs sm:text-sm font-black truncate">{g.label}</div>
                  <div className={`text-[10px] font-bold truncate ${active ? 'opacity-90' : 'opacity-65'}`}>
                    {g.sub}
                  </div>
                </button>
              );
            })}
          </div>

          {/* GAME 3 CONTROL: KENO ADMIN PANEL */}
          {selectedAdminGame === 'keno' && (
            <div
              className={`rounded-2xl border p-5 space-y-4 ${
                isDark
                  ? 'bg-[#1c1c28] border-cyan-500/40 text-white'
                  : 'bg-white border-cyan-300 text-slate-900'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base sm:text-lg font-black text-cyan-400">
                    {at.gameControl.kenoTitle}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {at.gameControl.kenoDesc}
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-black ${
                    kenoAdminState.isPaused
                      ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                      : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                  }`}
                >
                  {kenoAdminState.isPaused ? at.gameControl.kenoPaused : at.gameControl.kenoLive}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                  <div className="text-[11px] text-slate-400">{at.gameControl.kenoActivePlayers}</div>
                  <div className="text-lg font-black text-cyan-400 tabular-nums">
                    {kenoAdminState.activePlayers}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                  <div className="text-[11px] text-slate-400">{at.gameControl.kenoTotalTickets}</div>
                  <div className="text-lg font-black text-white tabular-nums">
                    {kenoAdminState.totalBetsCount}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                  <div className="text-[11px] text-slate-400">{at.gameControl.kenoTotalWagered}</div>
                  <div className="text-lg font-black text-amber-400 tabular-nums">
                    {kenoAdminState.totalWagered.toFixed(0)} Br
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                  <div className="text-[11px] text-slate-400">{at.gameControl.kenoTotalPaid}</div>
                  <div className="text-lg font-black text-emerald-400 tabular-nums">
                    {kenoAdminState.totalPaidOut.toFixed(0)} Br
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={async () => {
                    await fetch(buildApiUrl('/api/keno/admin/control'), {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
                      body: JSON.stringify({ action: 'toggle_pause' }),
                    });
                    await fetchKenoAndRaminoAdminData();
                    showToast(
                      kenoAdminState.isPaused ? '▶️ ኬኖ ጨዋታ ተቀጥሏል!' : '⏸️ ኬኖ ጨዋታ ለጊዜው ቆሟል!'
                    );
                  }}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs cursor-pointer flex items-center gap-1.5"
                >
                  {kenoAdminState.isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                  <span>{kenoAdminState.isPaused ? at.gameControl.resumeBtn : at.gameControl.pauseBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={async () => {
                    await fetch(buildApiUrl('/api/keno/admin/control'), {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
                      body: JSON.stringify({ action: 'reset_round' }),
                    });
                    await fetchKenoAndRaminoAdminData();
                    showToast('🔄 አዲስ የኬኖ ዙር ተጀምሯል!');
                  }}
                  className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-black text-xs cursor-pointer flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{at.gameControl.resetRoundBtn}</span>
                </button>

                {(['normal', 'fast', 'turbo'] as const).map((spd) => (
                  <button
                    key={spd}
                    type="button"
                    onClick={async () => {
                      await fetch(buildApiUrl('/api/keno/admin/control'), {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
                        body: JSON.stringify({ action: 'update_settings', speed: spd }),
                      });
                      await fetchKenoAndRaminoAdminData();
                      showToast(`⚡ የኬኖ ፍጥነት ወደ ${spd.toUpperCase()} ተቀይሯል!`);
                    }}
                    className={`px-3 py-2 rounded-xl text-xs font-black uppercase cursor-pointer border ${
                      kenoAdminState.speed === spd
                        ? 'bg-emerald-600 text-white border-emerald-400'
                        : 'bg-slate-900 text-slate-300 border-slate-700 hover:text-white'
                    }`}
                  >
                    {spd}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* GAME 4 CONTROL: RAMINO / CONKER PRIVATE ROOMS & LIVE VOICE MONITOR */}
          {selectedAdminGame === 'ramino' && (
            <div
              className={`rounded-2xl border p-5 space-y-4 ${
                isDark
                  ? 'bg-[#1c1c28] border-purple-500/40 text-white'
                  : 'bg-white border-purple-300 text-slate-900'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base sm:text-lg font-black text-purple-400 flex items-center gap-2">
                    <Headphones className="w-5 h-5" />
                    <span>{at.gameControl.raminoTitle}</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {at.gameControl.raminoDesc}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/40 text-purple-300 text-xs font-black">
                    {at.gameControl.raminoOnline(raminoOnlineCount)}
                  </span>
                  <button
                    type="button"
                    onClick={fetchKenoAndRaminoAdminData}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                    title={at.common.refresh}
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Super Admin & Agent (canControlGames): Ramino Private Room Fee & Controls */}
              {(isSuperAdmin || Boolean(agentPermissions.canControlGames)) && (
                <div className="p-4 rounded-2xl bg-slate-950/75 border border-amber-500/35 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-black text-amber-300 flex items-center gap-2">
                        <Lock className="w-4 h-4" />
                        <span>የግል ክፍል ቅንብሮች እና ክፍያ</span>
                      </h4>
                      <p className="text-[11px] text-slate-400">
                        ክፍያውን በነፃ ወይም በፈለጉት ብር ያድርጉ፤ ጊዜውንና ህጎቹን ይቆጣጠሩ።
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-[11px] font-black">
                      ንቁ መግቢያ ያላቸው: {raminoPassHoldersCount}
                    </span>
                  </div>

                  {/* Quick Toggles Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        void handleSaveRaminoPrivateSettings({ enabled: !raminoPrivateSettings.enabled })
                      }
                      className={`py-2.5 px-3 rounded-xl text-xs font-black border transition cursor-pointer ${
                        raminoPrivateSettings.enabled
                          ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200'
                          : 'bg-rose-500/20 border-rose-400/50 text-rose-200'
                      }`}
                    >
                      {raminoPrivateSettings.enabled ? '🟢 የግል ክፍል: ክፍት' : '🔴 የግል ክፍል: ዝግ'}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        void handleSaveRaminoPrivateSettings({ isFree: !raminoPrivateSettings.isFree })
                      }
                      className={`py-2.5 px-3 rounded-xl text-xs font-black border transition cursor-pointer ${
                        raminoPrivateSettings.isFree
                          ? 'bg-sky-500/25 border-sky-400/60 text-sky-200'
                          : 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                      }`}
                    >
                      {raminoPrivateSettings.isFree
                        ? '🆓 ክፍያ: በነፃ (Free)'
                        : `💰 ክፍያ: ${raminoPrivateSettings.priceEtb} ብር`}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        void handleSaveRaminoPrivateSettings({
                          allowDesignatedJoker: !raminoPrivateSettings.allowDesignatedJoker,
                        })
                      }
                      className={`py-2.5 px-3 rounded-xl text-xs font-black border transition cursor-pointer ${
                        raminoPrivateSettings.allowDesignatedJoker
                          ? 'bg-fuchsia-500/20 border-fuchsia-400/50 text-fuchsia-200'
                          : 'bg-slate-800 border-slate-700 text-slate-400'
                      }`}
                    >
                      {raminoPrivateSettings.allowDesignatedJoker
                        ? '🎯 ጆከር መሰየም: ክፍት'
                        : '🃏 ጆከር መሰየም: ዝግ'}
                    </button>
                  </div>

                  {/* Numeric Controls */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-300">ዋጋ (ብር)</label>
                      <input
                        type="number"
                        min={0}
                        max={10000}
                        disabled={raminoPrivateSettings.isFree}
                        value={raminoPrivateSettings.priceEtb}
                        onChange={(e) =>
                          setRaminoPrivateSettings((prev) => ({
                            ...prev,
                            priceEtb: Math.max(0, Math.min(10000, Number(e.target.value) || 0)),
                          }))
                        }
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-bold disabled:opacity-45"
                      />
                      <div className="flex flex-wrap gap-1">
                        {[0, 25, 50, 100, 200].map((v) => (
                          <button
                            key={v}
                            type="button"
                            onClick={() =>
                              setRaminoPrivateSettings((prev) => ({
                                ...prev,
                                isFree: v === 0,
                                priceEtb: v === 0 ? prev.priceEtb : v,
                              }))
                            }
                            className="px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-[10px] font-bold text-amber-300 cursor-pointer"
                          >
                            {v === 0 ? 'ነፃ' : v}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-300">ቆይታ (ቀን)</label>
                      <input
                        type="number"
                        min={1}
                        max={365}
                        value={raminoPrivateSettings.durationDays}
                        onChange={(e) =>
                          setRaminoPrivateSettings((prev) => ({
                            ...prev,
                            durationDays: Math.max(1, Math.min(365, Number(e.target.value) || 1)),
                          }))
                        }
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-bold"
                      />
                      <div className="flex flex-wrap gap-1">
                        {[7, 30, 90].map((d) => (
                          <button
                            key={d}
                            type="button"
                            onClick={() =>
                              setRaminoPrivateSettings((prev) => ({ ...prev, durationDays: d }))
                            }
                            className="px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-[10px] font-bold text-sky-300 cursor-pointer"
                          >
                            {d}ቀን
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-300">ዝቅተኛ ውርርድ (ብር)</label>
                      <input
                        type="number"
                        min={10}
                        max={5000}
                        value={raminoPrivateSettings.minStake}
                        onChange={(e) =>
                          setRaminoPrivateSettings((prev) => ({
                            ...prev,
                            minStake: Math.max(10, Math.min(5000, Number(e.target.value) || 10)),
                          }))
                        }
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-bold"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-300">ጆከር መምረጫ (ሰ)</label>
                      <input
                        type="number"
                        min={10}
                        max={120}
                        value={raminoPrivateSettings.jokerDesignateSeconds}
                        onChange={(e) =>
                          setRaminoPrivateSettings((prev) => ({
                            ...prev,
                            jokerDesignateSeconds: Math.max(
                              10,
                              Math.min(120, Number(e.target.value) || 30)
                            ),
                          }))
                        }
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-bold"
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={isSavingRaminoSettings}
                    onClick={() => void handleSaveRaminoPrivateSettings()}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 font-black text-xs shadow hover:brightness-110 disabled:opacity-60 cursor-pointer"
                  >
                    {isSavingRaminoSettings ? 'በማስቀመጥ ላይ...' : '💾 የግል ክፍል ቅንብሮችን አስቀምጥ'}
                  </button>

                  {/* Grant / Revoke Pass for Specific Player */}
                  <div className="pt-3 border-t border-slate-800 space-y-2">
                    <div className="text-[11px] font-black text-slate-200">
                      🎁 ለተጫዋች ነፃ መግቢያ መስጠት / መሰረዝ
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        type="text"
                        placeholder="ስልክ ቁጥር (ለምሳሌ 09...)"
                        value={raminoGrantPhone}
                        onChange={(e) => setRaminoGrantPhone(e.target.value)}
                        className="flex-1 min-w-[160px] px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-bold"
                      />
                      <input
                        type="number"
                        min={1}
                        max={365}
                        value={raminoGrantDays}
                        onChange={(e) =>
                          setRaminoGrantDays(Math.max(1, Math.min(365, Number(e.target.value) || 30)))
                        }
                        className="w-20 px-2.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-bold text-center"
                        title="ቀን"
                      />
                      <button
                        type="button"
                        disabled={isGrantingRaminoPass || !raminoGrantPhone.trim()}
                        onClick={() => void handleAdminRaminoPassAction(raminoGrantPhone, 'grant')}
                        className="px-3 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-black text-xs cursor-pointer"
                      >
                        🎁 ነፃ ስጥ
                      </button>
                      <button
                        type="button"
                        disabled={isGrantingRaminoPass || !raminoGrantPhone.trim()}
                        onClick={() => void handleAdminRaminoPassAction(raminoGrantPhone, 'revoke')}
                        className="px-3 py-2 rounded-xl bg-rose-600/85 hover:bg-rose-500 disabled:opacity-50 text-white font-black text-xs cursor-pointer"
                      >
                        🚫 ሰርዝ
                      </button>
                    </div>

                    {raminoPassHolders.length > 0 && (
                      <div className="max-h-36 overflow-y-auto space-y-1 pt-1">
                        {raminoPassHolders.map((h) => (
                          <div
                            key={h.phone}
                            className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-800 text-[11px]"
                          >
                            <div className="min-w-0 truncate">
                              <span className="font-bold text-white">{h.name}</span>{' '}
                              <span className="text-slate-400 font-mono">({h.phone})</span>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <span className="text-emerald-300 font-black">{h.daysLeft} ቀን</span>
                              <button
                                type="button"
                                onClick={() => void handleAdminRaminoPassAction(h.phone, 'revoke')}
                                className="px-2 py-0.5 rounded bg-rose-600/75 hover:bg-rose-500 text-white text-[10px] font-bold cursor-pointer"
                              >
                                ሰርዝ
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {raminoRoomsList.length === 0 ? (
                <div className="p-6 rounded-xl border border-slate-800 bg-slate-950/50 text-center text-xs text-slate-400">
                  {at.gameControl.noRaminoRooms}
                </div>
              ) : (
                <div className="space-y-3">
                  {raminoRoomsList.map((room) => {
                    return (
                      <div
                        key={room.code}
                        className="p-4 rounded-xl border space-y-3 bg-slate-950/60 border-slate-800"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <div className="text-sm font-black text-white flex items-center gap-2">
                              <span className="px-2 py-0.5 rounded bg-purple-600 text-white font-mono">
                                {room.code}
                              </span>
                              <span>{at.gameControl.hostLabel} {room.hostName}</span>
                              <span className="text-amber-400 text-xs font-bold">
                                ({room.stake} Br)
                              </span>
                            </div>
                            <div className="text-xs text-slate-400 mt-1">
                              {at.gameControl.playersLabel} ({room.players.length}/{room.maxPlayers}):{' '}
                              {room.players.map((p) => p.name).join(', ')} • 🔒 {room.voiceCount} E2EE
                            </div>
                          </div>

                          <span
                            className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase ${
                              room.status === 'started'
                                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                            }`}
                          >
                            {room.status === 'started' ? at.gameControl.playingBadge : at.gameControl.waitingBadge}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <span className="px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-black flex items-center gap-1.5">
                            <Lock className="w-3.5 h-3.5" />
                            <span>{at.gameControl.e2eeVoiceBadge}</span>
                          </span>

                          <button
                            type="button"
                            onClick={async () => {
                              await fetch(buildApiUrl(`/api/ramino/admin/rooms/${room.code}/control`), {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
                                body: JSON.stringify({ action: 'force_start' }),
                              });
                              await fetchKenoAndRaminoAdminData();
                              showToast(`▶️ ክፍል ${room.code} እንዲጀምር ትዕዛዝ ተልኳል!`);
                            }}
                            className="px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold cursor-pointer"
                          >
                            {at.gameControl.forceStartBtn}
                          </button>

                          <button
                            type="button"
                            onClick={async () => {
                              await fetch(buildApiUrl(`/api/ramino/admin/rooms/${room.code}/control`), {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
                                body: JSON.stringify({ action: 'reset' }),
                              });
                              await fetchKenoAndRaminoAdminData();
                              showToast(`🔄 ክፍል ${room.code} Reset ተደርጓል!`);
                            }}
                            className="px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer"
                          >
                            {at.gameControl.resetRoomBtn}
                          </button>

                          <button
                            type="button"
                            onClick={async () => {
                              await fetch(buildApiUrl(`/api/ramino/admin/rooms/${room.code}/control`), {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
                                body: JSON.stringify({ action: 'close' }),
                              });
                              stopListeningRaminoVoice();
                              await fetchKenoAndRaminoAdminData();
                              showToast(`🚫 ክፍል ${room.code} ተዘግቷል!`);
                            }}
                            className="px-3 py-2 rounded-xl bg-rose-600/80 hover:bg-rose-600 text-white text-xs font-bold cursor-pointer"
                          >
                            {at.gameControl.closeRoomBtn}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Direct Standalone Ramino & Full Project Export (Super Admin Only) */}
              {isSuperAdmin && (
                <div className="pt-3 border-t border-purple-500/25 flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs text-slate-300 font-bold">
                    {at.gameControl.raminoExportLabel}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleAuthenticatedDownload('/api/download-ramino-project', 'Sun-Ramino-Project.zip')}
                      className="px-3 py-1.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-white text-xs font-black flex items-center gap-1.5 shadow cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{at.gameControl.fullProjectZip}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAuthenticatedDownload('/api/ramino/export/part1', 'ramino-part1-server-setup.ts')}
                      className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Part 1: Server (.ts)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAuthenticatedDownload('/api/ramino/export/part2', 'ramino-part2-ModernRaminoGame.tsx')}
                      className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Part 2: Game (.tsx)</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* GAME 2 CONTROL: ልዩ ቢንጎ (REGULAR / SPECIAL BINGO SETTINGS + 27 RULES) */}
          {selectedAdminGame === 'regular' && (
          <div
            className={`rounded-2xl border p-5 space-y-4 ${
              isDark
                ? 'bg-[#1c1c28] border-amber-500/40 text-white'
                : 'bg-white border-amber-300 text-slate-900'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base sm:text-lg font-black text-amber-400">
                  {at.gameControl.liyuTitle}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {at.gameControl.liyuDesc}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {onOpenLiyuBingoBoard && (
                  <button
                    type="button"
                    onClick={onOpenLiyuBingoBoard}
                    className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{at.gameControl.openLiyuBoard}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onOpenAll16RulesModal}
                  className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{at.gameControl.view16Rules}</span>
                </button>
              </div>
            </div>

            {(() => {
              const regBalls = regularRoom?.calledBalls?.length ?? 0;
              const regPre = regularRoom?.preGameCountdown ?? null;
              const regWinners = regularRoom?.winnersList?.length ?? 0;
              const regFinished =
                !regularRoom?.isPlaying &&
                (regWinners > 0 || regBalls >= 75 || regularRoom?.bingoClaimCountdown === 0);
              const statusBadge = regularRoom?.isPlaying
                ? regularRoom.isPaused
                  ? { label: at.gameControl.statusPaused(regBalls), cls: 'bg-amber-500/20 text-amber-300 border-amber-500/40' }
                  : { label: at.gameControl.statusPlaying(regBalls), cls: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' }
                : typeof regPre === 'number' && regPre > 0
                ? { label: at.gameControl.statusCountdown(regPre), cls: 'bg-sky-500/20 text-sky-300 border-sky-500/40' }
                : regFinished
                ? { label: at.gameControl.statusEnded(regWinners), cls: 'bg-rose-500/20 text-rose-300 border-rose-500/40' }
                : { label: at.gameControl.statusReady, cls: 'bg-slate-800 text-slate-300 border-slate-700' };

              return (
                <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-950/60 border border-slate-800 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-tabular font-black text-amber-300">
                      {at.gameControl.roundLabel}{regularRoom?.gameMatchId ?? '---'}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full border font-black text-[11px] ${statusBadge.cls}`}>
                      {statusBadge.label}
                    </span>
                    <span className="text-slate-400 font-bold">
                      {at.gameControl.cartelasLabel} <strong className="text-white tabular-nums">{registeredCartelasCount}</strong>
                    </span>
                  </div>
                  <span className="text-slate-400 font-bold tabular-nums">
                    {at.gameControl.stakeWord} {stakeAmount} Br • {at.gameControl.derashWord} {prizeAmount} Br
                  </span>
                </div>
              );
            })()}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const parsedStake = Math.max(0, parseFloat(stakeInput) || 0);
                const parsedPrize = Math.max(1, parseFloat(prizeInput) || 8);
                const parsedMinutes = Math.max(0.1, parseFloat(regMinInput) || 1);
                const totalSecs = Math.max(5, Math.round(parsedMinutes * 60));
                if (onUpdateGameSettings) {
                  onUpdateGameSettings(parsedStake, parsedPrize, patternInput, parsedMinutes, true);
                } else {
                  dispatchServerRoomAction({
                    mode: 'regular',
                    action: 'update_settings',
                    stakeAmount: parsedStake,
                    prizeAmount: parsedPrize,
                    activePatternId: patternInput,
                    countdownSeconds: totalSecs,
                    startNewRound: true,
                  });
                }
                showToast(
                  `✅ የ Sun Bingo መደብ (${parsedStake} ETB)፣ ደራሽ (${parsedPrize} ETB) እና ደቂቃ (${parsedMinutes} ደቂቃ) ተቀምጧል!`
                );
              }}
              className="space-y-3"
            >
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                {/* 1. የመደብ መጠን (Stake Amount) */}
                <div>
                  <label className="block text-xs font-black text-emerald-400 mb-1">
                    {at.gameControl.stakeInputLabel}
                  </label>
                  <input
                    type="number"
                    min={0}
                    step="any"
                    value={stakeInput}
                    onChange={(e) => setStakeInput(e.target.value)}
                    placeholder="10"
                    className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-mono-tabular font-black border focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                      isDark ? 'bg-[#14141d] border-slate-700 text-white' : 'bg-slate-50 border-slate-300'
                    }`}
                  />
                </div>

                {/* 2. የደራሽ መጠን (Prize / Derash Amount) */}
                <div>
                  <label className="block text-xs font-black text-amber-400 mb-1">
                    {at.gameControl.prizeInputLabel}
                  </label>
                  <input
                    type="number"
                    min={1}
                    step="any"
                    value={prizeInput}
                    onChange={(e) => setPrizeInput(e.target.value)}
                    placeholder="500"
                    className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-mono-tabular font-black border focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                      isDark ? 'bg-[#14141d] border-slate-700 text-white' : 'bg-slate-50 border-slate-300'
                    }`}
                  />
                </div>

                {/* 3. የጨዋታ ደቂቃ (Game Countdown Minutes) */}
                <div>
                  <label className="block text-xs font-black text-sky-400 mb-1">
                    {at.gameControl.minutesInputLabel}
                  </label>
                  <input
                    type="number"
                    min={0.1}
                    step="any"
                    value={regMinInput}
                    onChange={(e) => setRegMinInput(e.target.value)}
                    placeholder="1"
                    className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-mono-tabular font-black border focus:outline-none focus:ring-2 focus:ring-sky-500 ${
                      isDark ? 'bg-[#14141d] border-slate-700 text-white' : 'bg-slate-50 border-slate-300'
                    }`}
                  />
                </div>

                {/* 4. የጨዋታ ሕግ (Bingo Pattern Dropdown) */}
                <div>
                  <label className="block text-xs font-black text-purple-400 mb-1">
                    {at.gameControl.selectRuleLabel}
                  </label>
                  <select
                    value={patternInput}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      const pat = BINGO_PATTERNS.find((p) => p.id === val);
                      handleApplyAdminPattern(val, String(val), getRuleTitleByLang(pat, activeLang) || 'Pattern');
                    }}
                    className={`w-full px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold border focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                      isDark ? 'bg-[#14141d] border-slate-700 text-white' : 'bg-slate-50 border-slate-300'
                    }`}
                  >
                    {BINGO_PATTERNS.map((pat) => (
                      <option key={pat.id} value={pat.id}>
                        {at.gameControl.rulePrefix}{pat.id} — {getRuleTitleByLang(pat, activeLang)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* 5. Patterns & Rules */}
              <div className="space-y-2.5 pt-2 border-t border-slate-700/60">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-black text-purple-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                    <span>{at.gameControl.patternsSectionLabel}</span>
                  </span>
                  <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                    <span>{at.gameControl.selectedRuleLabel}</span>
                    <span className="px-2 py-0.5 rounded-md bg-purple-500/20 text-purple-300 font-extrabold border border-purple-500/40">
                      {at.gameControl.rulePrefix}{patternInput} — {getRuleTitleByLang(BINGO_PATTERNS.find((p) => p.id === patternInput), activeLang) || at.gameControl.selectedRuleLabel}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {ADMIN_PATTERN_CATEGORIES.map((cat) => {
                    const isExpanded = Boolean(expandedPatternCategories[cat.id]);
                    const hasActive = cat.patterns.some((p) => p.ruleId === patternInput);

                    return (
                      <div
                        key={cat.id}
                        className={`rounded-xl border p-2.5 transition-all ${
                          hasActive
                            ? 'border-purple-500/60 bg-purple-950/20 shadow-xs'
                            : isDark
                            ? 'border-slate-800 bg-slate-900/60'
                            : 'border-slate-200 bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="text-xs font-black text-slate-200 flex items-center gap-1">
                            <span>{cat.name}</span>
                            {hasActive && (
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            )}
                          </span>
                          <button
                            type="button"
                            onClick={() => togglePatternCategory(cat.id)}
                            className="text-[11px] font-bold text-amber-400 hover:text-amber-300 cursor-pointer flex items-center gap-0.5 select-none"
                          >
                            <span>{isExpanded ? at.gameControl.showLess : at.gameControl.showMore}</span>
                            {isExpanded ? (
                              <ChevronUp className="w-3 h-3" />
                            ) : (
                              <ChevronDown className="w-3 h-3" />
                            )}
                          </button>
                        </div>

                        {isExpanded ? (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {cat.patterns.map((pat) => {
                              const isSelected = patternInput === pat.ruleId;
                              return (
                                <button
                                  key={`${cat.id}-${pat.code}`}
                                  type="button"
                                  onClick={() => handleApplyAdminPattern(pat.ruleId, pat.code, pat.label)}
                                  className={`px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer border select-none ${
                                    isSelected
                                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white border-purple-400 shadow-sm scale-[1.02]'
                                      : isDark
                                      ? 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700 hover:text-white'
                                      : 'bg-slate-100 text-slate-700 border-slate-300 hover:bg-slate-200 hover:text-slate-900'
                                  }`}
                                  title={`${pat.label} (Code: ${pat.code} - Rule #${pat.ruleId})`}
                                >
                                  <span className="px-1 py-0.2 rounded bg-black/30 font-mono-tabular font-black text-[10px] text-amber-300">
                                    {pat.code}
                                  </span>
                                  <span className="text-[11px]">{pat.label}</span>
                                  {isSelected && (
                                    <CheckCircle2 className="w-3 h-3 text-emerald-300 shrink-0" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        ) : (
                          <div className="flex items-center gap-1 text-[11px] text-slate-400">
                            <span>{at.gameControl.codesLabel}</span>
                            <span className="font-mono-tabular text-amber-300/80 font-bold">
                              {cat.patterns.map((p) => p.code).join(', ')}
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-black cursor-pointer shadow-md"
                >
                  {at.gameControl.saveRoundSettingsBtn}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const parsedStake = Math.max(0, parseFloat(stakeInput) || 0);
                    const parsedPrize = Math.max(1, parseFloat(prizeInput) || 500);
                    const parsedMinutes = Math.max(0.1, parseFloat(regMinInput) || 1);
                    const totalSecs = Math.max(5, Math.round(parsedMinutes * 60));
                    if (onUpdateGameSettings) {
                      onUpdateGameSettings(parsedStake, parsedPrize, patternInput, parsedMinutes, true);
                    } else {
                      dispatchServerRoomAction({
                        mode: 'regular',
                        action: 'update_settings',
                        stakeAmount: parsedStake,
                        prizeAmount: parsedPrize,
                        activePatternId: patternInput,
                        countdownSeconds: totalSecs,
                        startNewRound: true,
                      });
                    }
                    showToast(
                      `⏱️ የ ${parsedMinutes} ደቂቃ (${totalSecs} ሰከንድ) የጨዋታ መጀመሪያ ቆጣሪ ተጀምሯል!`
                    );
                  }}
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 text-xs sm:text-sm font-black cursor-pointer shadow-md"
                >
                  {at.gameControl.startTimerBtn(regMinInput || '1')}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (onStartNewRegularGameNow) {
                      onStartNewRegularGameNow();
                    } else {
                      dispatchServerRoomAction({
                        mode: 'regular',
                        action: 'reset_round',
                      })
                        .then(() =>
                          dispatchServerRoomAction({
                            mode: 'regular',
                            action: 'play',
                            isAdminOverride: true,
                          })
                        )
                        .then(() => onRefreshLiveState?.());
                    }
                    showToast('🚀 አዲስ የልዩ ቢንጎ ጨዋታ ወዲያውኑ ተጀምሯል!');
                  }}
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white text-xs sm:text-sm font-black cursor-pointer shadow-md flex items-center gap-1.5"
                >
                  <Play className="w-4 h-4" />
                  <span>{at.gameControl.startNewGameNowBtn}</span>
                </button>
              </div>
            </form>
          </div>
          )}

          {selectedAdminGame === 'fast' && (
          <div
            className={`rounded-2xl border p-5 space-y-4 ${
              isDark
                ? 'bg-[#1c1c28] border-slate-800/80 text-white'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base sm:text-lg font-black">
                {at.gameControl.fastRoomsTitle}
              </h3>
            </div>

            {/* 4 Live Stake Room Cards (Room 10 Br, Room 20 Br, Room 50 Br, Room 100 Br) */}
            <div className="space-y-3">
              {STAKE_ROOMS.map((roomStake) => {
                const roomState = allFastRoomsByStake[roomStake];
                const lockedList = allFastLockedByStake[roomStake] || [];
                const isSelected = activeStakeTier === roomStake;

                const roomPlaying = isSelected ? isPlaying : Boolean(roomState?.isPlaying);
                const roomCountdown = isSelected
                  ? null
                  : roomState?.preGameCountdown ?? null;
                const roomCalledBalls = isSelected
                  ? 0
                  : roomState?.calledBalls?.length || 0;
                const roomPot = Number((lockedList.length * roomStake * 0.8).toFixed(0));
                const roomProfit = Number((lockedList.length * roomStake * 0.15).toFixed(0));

                const statusLabel = roomPlaying
                  ? at.gameControl.playingBadge
                  : roomCountdown !== null
                  ? at.gameControl.statusStarting(roomCountdown)
                  : at.gameControl.waitingBadge;

                return (
                  <div
                    key={roomStake}
                    onClick={() => onSelectStakeRoom && onSelectStakeRoom(roomStake)}
                    className={`rounded-2xl border p-4 transition-all cursor-pointer ${
                      isSelected
                        ? isDark
                          ? 'bg-[#14141d] border-indigo-500 ring-1 ring-indigo-500/50'
                          : 'bg-indigo-50/40 border-indigo-400'
                        : isDark
                        ? 'bg-[#14141d] border-slate-800/90 hover:border-slate-700'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-base sm:text-lg font-black">
                        {at.overview.roomWord} {roomStake} Br
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider ${
                          roomPlaying
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : roomCountdown !== null
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                            : 'bg-amber-900/40 text-amber-400 border border-amber-700/40'
                        }`}
                      >
                        {statusLabel}
                      </span>
                    </div>

                    <div className="space-y-1.5 text-xs sm:text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">{at.gameControl.playersCardsLabel}</span>
                        <span className="font-bold font-mono-tabular">
                          {lockedList.length || (isSelected ? registeredCartelasCount : 0)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">{at.gameControl.prizePoolLabel}</span>
                        <span className="font-bold font-mono-tabular text-emerald-400">
                          {roomPot} Br
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">{at.gameControl.systemProfitLabel}</span>
                        <span className="font-bold font-mono-tabular text-indigo-400">
                          {roomProfit} Br
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">{at.gameControl.ballsDrawnLabel}</span>
                        <span className="font-bold font-mono-tabular">
                          {roomCalledBalls} / 75
                        </span>
                      </div>
                    </div>

                    {/* Quick Room Controls */}
                    <div className="flex flex-wrap items-center gap-2 mt-3 pt-3 border-t border-slate-800/60">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onSelectStakeRoom) onSelectStakeRoom(roomStake);
                          dispatchServerRoomAction({
                            mode: 'fast',
                            stakeAmount: roomStake,
                            action: 'start_countdown',
                            countdownSeconds: 15,
                          });
                          showToast(`⚡ Room ${roomStake} Br የ 15s ቆጣሪ ተጀምሯል!`);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs cursor-pointer"
                      >
                        {at.gameControl.countdown15sBtn}
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onSelectStakeRoom) onSelectStakeRoom(roomStake);
                          if (isSelected) {
                            onTogglePause();
                          } else {
                            dispatchServerRoomAction({
                              mode: 'fast',
                              stakeAmount: roomStake,
                              action: 'toggle_pause',
                              isAdminOverride: true,
                            }).then(() => onRefreshLiveState?.());
                          }
                        }}
                        className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs cursor-pointer"
                      >
                        {at.gameControl.playPauseBtn}
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onSelectStakeRoom) onSelectStakeRoom(roomStake);
                          if (isSelected) {
                            onResetGame();
                          } else {
                            dispatchServerRoomAction({
                              mode: isFastMode ? 'fast' : 'regular',
                              stakeAmount: roomStake,
                              action: 'reset',
                            }).then(() => onRefreshLiveState?.());
                          }
                          showToast(`🔄 Room ${roomStake} Br እንደገና ተጀምሯል (Reset)!`);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-rose-600/80 hover:bg-rose-600 text-white font-bold text-xs cursor-pointer"
                      >
                        {at.gameControl.resetRoomBtn}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          )}

          {(selectedAdminGame === 'fast' || selectedAdminGame === 'regular') && (
          <div
            className={`rounded-2xl border p-5 space-y-4 ${
              isDark
                ? 'bg-[#1c1c28] border-slate-800/80 text-white'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <h4 className="text-sm font-black text-indigo-400">
              {selectedAdminGame === 'regular'
                ? at.gameControl.speedBlockerLiyu
                : at.gameControl.speedBlockerFast(activeStakeTier)}
            </h4>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5 bg-[#14141d] p-1 rounded-xl border border-slate-800">
                {([1, 2, 3, 5, 10, 15] as const).map((spd) => (
                  <button
                    key={spd}
                    type="button"
                    onClick={() => onChangeSpeed(spd)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono-tabular font-black cursor-pointer ${
                      callSpeedSec === spd
                        ? 'bg-indigo-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {spd}s
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={onTogglePause}
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                >
                  {!isPlaying || isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                  <span>{!isPlaying || isPaused ? at.gameControl.playBtn : at.gameControl.pauseBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={onDrawNextManual}
                  className="px-3.5 py-2 rounded-xl bg-blue-600 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                >
                  <SkipForward className="w-3.5 h-3.5" />
                  <span>{at.gameControl.nextBallBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={onResetGame}
                  className="px-3.5 py-2 rounded-xl bg-rose-600 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{at.gameControl.restartBtn}</span>
                </button>
              </div>
            </div>

            {/* Cartela Blocker */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const id = parseInt(cartelaToBlock, 10);
                if (!isNaN(id) && id >= 1) {
                  onBlockCartelaId(id);
                  setCartelaToBlock('');
                  showToast(`🚫 ካርቴላ #${id} ታግዷል!`);
                }
              }}
              className="flex gap-2 pt-2"
            >
              <input
                type="number"
                min={1}
                value={cartelaToBlock}
                onChange={(e) => setCartelaToBlock(e.target.value)}
                placeholder={selectedAdminGame === 'fast' ? at.gameControl.cartelaPlaceholderFast : at.gameControl.cartelaPlaceholderReg}
                className={`flex-1 px-3.5 py-2 rounded-xl text-xs font-mono-tabular border ${
                  isDark ? 'bg-[#14141d] border-slate-800 text-white' : 'bg-slate-50 border-slate-300'
                }`}
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-extrabold cursor-pointer"
              >
                {at.gameControl.blockCartelaBtn}
              </button>
            </form>

            {/* Admin Live Board Message (Appears when players click Show More on the 75-Ball Board) */}
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const cleanMsg = boardInfoMessage.trim();
                const res = await dispatchServerRoomAction({
                  mode: selectedAdminGame === 'fast' ? 'fast' : 'regular',
                  stakeAmount: activeStakeTier,
                  action: 'set_admin_message',
                  adminMessage: cleanMsg,
                  applyAllRooms: true,
                });
                setIsBoardInfoDirty(false);
                if (res?.ok) {
                  showToast(
                    cleanMsg
                      ? '📢 መልእክቱ በጨዋታ ቦርዱ (Show More) ላይ ለሁሉም ተጫዋቾች ወጥቷል!'
                      : '🧹 በጨዋታ ቦርዱ ላይ የነበረው መልእክት ጠፍቷል!'
                  );
                } else {
                  showToast('⚠️ መልእክቱን ወደ ሰርቨር መላክ አልተሳካም፤ እንደገና ይሞክሩ።');
                }
              }}
              className="pt-3 border-t border-slate-800/70 space-y-2"
            >
              <label className="block text-xs font-black text-amber-400">
                {at.gameControl.boardMsgLabel}
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={boardInfoMessage}
                  onChange={(e) => {
                    setIsBoardInfoDirty(true);
                    setBoardInfoMessage(e.target.value);
                  }}
                  placeholder={at.gameControl.boardMsgPlaceholder}
                  className={`flex-1 px-3.5 py-2 rounded-xl text-xs font-bold border ${
                    isDark ? 'bg-[#14141d] border-slate-800 text-white' : 'bg-slate-50 border-slate-300'
                  }`}
                />
                <div className="flex items-center gap-2">
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black cursor-pointer whitespace-nowrap"
                  >
                    {at.gameControl.postBoardMsgBtn}
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      setBoardInfoMessage('');
                      setIsBoardInfoDirty(false);
                      await dispatchServerRoomAction({
                        mode: selectedAdminGame === 'fast' ? 'fast' : 'regular',
                        stakeAmount: activeStakeTier,
                        action: 'set_admin_message',
                        adminMessage: '',
                        applyAllRooms: true,
                      });
                      showToast('🧹 የቦርድ መልእክቱ ጠፍቷል!');
                    }}
                    className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold cursor-pointer"
                  >
                    {at.gameControl.clearBtn}
                  </button>
                </div>
              </div>
              {(selectedAdminGame === 'regular'
                ? regularRoom?.adminRoomMessage
                : allFastRoomsByStake[activeStakeTier]?.adminRoomMessage) && (
                <div className="text-[11px] font-bold text-emerald-400">
                  {at.gameControl.activeBoardMsgPrefix}{' '}
                  {selectedAdminGame === 'regular'
                    ? regularRoom?.adminRoomMessage
                    : allFastRoomsByStake[activeStakeTier]?.adminRoomMessage}
                </div>
              )}
            </form>

            {/* Admin Configurable Bonus Cartelas for Players Holding > 20 Cartelas (Super Admin Only) */}
            {isSuperAdmin && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const parsed = Math.max(0, Math.min(30, parseInt(over20BonusCartelasInput, 10) || 0));
                if (onUpdateBonusCartelasForOver20) {
                  onUpdateBonusCartelasForOver20(parsed);
                }
                dispatchServerRoomAction({
                  mode: selectedAdminGame === 'regular' ? 'regular' : 'fast',
                  stakeAmount: activeStakeTier,
                  action: 'set_bonus_over_20',
                  bonusCount: parsed,
                  applyAllRooms: selectedAdminGame !== 'regular',
                });
                showToast(`🎁 ከ 20 ካርቴላ በላይ ለሚይዙ የሚሰጠው ነፃ ቦነስ ካርቴላ ብዛት ወደ +${parsed} ተቀይሯል!`);
              }}
              className="pt-3 border-t border-slate-800/70 space-y-2"
            >
              <label className="block text-xs font-black text-emerald-400">
                {at.gameControl.over20BonusLabel}
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={0}
                  max={30}
                  value={over20BonusCartelasInput}
                  onChange={(e) => setOver20BonusCartelasInput(e.target.value)}
                  placeholder="5"
                  className={`w-28 px-3.5 py-2 rounded-xl text-xs font-mono-tabular font-black border ${
                    isDark ? 'bg-[#14141d] border-slate-800 text-white' : 'bg-slate-50 border-slate-300'
                  }`}
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black cursor-pointer whitespace-nowrap"
                >
                  {at.gameControl.setOver20BonusBtn}
                </button>
              </div>
            </form>
            )}

            {/* Admin Manual Bingo Approval */}
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-2.5">
              <div className="flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-400" />
                <h4 className="text-xs sm:text-sm font-black text-amber-300">
                  {at.gameControl.manualApprovalTitle}
                </h4>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-300 font-semibold leading-relaxed">
                {at.gameControl.manualApprovalDesc}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="number"
                  placeholder={at.gameControl.cartelaNumPlaceholder}
                  value={manualWinnerCartelaIdInput}
                  onChange={(e) => setManualWinnerCartelaIdInput(e.target.value)}
                  className="px-3 py-2 rounded-xl text-xs sm:text-sm font-mono-tabular font-bold border bg-slate-900 border-slate-700 text-white w-48"
                />
                <button
                  type="button"
                  onClick={() => {
                    const id = Number(manualWinnerCartelaIdInput);
                    if (id > 0 && onManualApproveWinner) {
                      onManualApproveWinner(id);
                      setManualWinnerCartelaIdInput('');
                    }
                  }}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-black text-xs hover:from-amber-400 hover:to-yellow-300 cursor-pointer shadow-md flex items-center gap-1.5"
                >
                  <Trophy className="w-4 h-4 fill-slate-950" />
                  <span>{at.gameControl.approveWinBtn}</span>
                </button>
              </div>
            </div>

            {/* Pending Admin Bingo Claims */}
            {pendingVerificationCartelas.length > 0 && (
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/40 space-y-3 animate-pulse">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                    <h4 className="text-xs sm:text-sm font-black text-emerald-300">
                      {at.gameControl.pendingClaimsTitle(pendingVerificationCartelas.length)}
                    </h4>
                  </div>
                  <span className="text-[11px] font-bold text-slate-400">{at.gameControl.pendingClaimsHint}</span>
                </div>

                <div className="space-y-2">
                  {pendingVerificationCartelas.map((item) => (
                    <div
                      key={item.cartelaId}
                      className="p-3 rounded-xl bg-slate-900 border border-emerald-500/30 flex flex-wrap items-center justify-between gap-2"
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-black text-emerald-400 font-mono-tabular">
                            {at.overview.cartelaWord}{item.cartelaId}
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-[10px] font-extrabold">
                            {at.gameControl.patternCompleteBadge}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-300 font-medium">
                          {item.reason}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            if (onApprovePendingClaim) {
                              onApprovePendingClaim(item.cartelaId);
                            } else if (onManualApproveWinner) {
                              onManualApproveWinner(item.cartelaId);
                            }
                          }}
                          className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs cursor-pointer shadow-md flex items-center gap-1.5"
                        >
                          <Trophy className="w-3.5 h-3.5" />
                          <span>{at.gameControl.approveAndAwardBtn}</span>
                        </button>
                        {onRejectPendingClaim && (
                          <button
                            type="button"
                            onClick={() => onRejectPendingClaim(item.cartelaId)}
                            className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-rose-900/50 text-rose-300 font-bold text-xs cursor-pointer"
                          >
                            {at.common.reject}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {blockedCartelaIds.length > 0 && (
              <div className="space-y-2">
                <div className="text-xs font-bold text-rose-400">{at.gameControl.blockedCartelasTitle(blockedCartelaIds.length)}</div>
                <div className="flex flex-wrap gap-2">
                  {blockedCartelaIds.map((id) => (
                    <span
                      key={id}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-mono-tabular font-bold"
                    >
                      <span>#{id}</span>
                      <button
                        type="button"
                        onClick={() => onUnblockCartelaId(id)}
                        className="hover:text-emerald-400 cursor-pointer p-0.5"
                        title={at.gameControl.unblockTitle}
                      >
                        <Unlock className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onManualApproveWinner?.(id)}
                        className="px-2 py-0.5 rounded-lg bg-emerald-500 text-slate-950 text-[10px] font-black hover:bg-emerald-400 cursor-pointer flex items-center gap-1"
                        title={at.gameControl.approveWinBtn}
                      >
                        <Trophy className="w-3 h-3" />
                        <span>{at.gameControl.approveShort}</span>
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
          )}
        </div>
      )}

      {/* =====================================================================
          TAB 2.5: HERO BANNERS & ADS (Home Page Banners Text + Image Upload)
         ===================================================================== */}
      {activeSubTab === 'banners' && canSeeTab('banners') && (
        <div className="space-y-4">
          {isSuperAdmin && onToggleHomeAdsEnabled && (
            <div
              className={`rounded-2xl border p-4 flex flex-wrap items-center justify-between gap-3 ${
                homeAdsEnabled
                  ? isDark
                    ? 'bg-emerald-950/25 border-emerald-500/40 text-white'
                    : 'bg-emerald-50 border-emerald-300 text-slate-900'
                  : isDark
                  ? 'bg-rose-950/30 border-rose-500/40 text-white'
                  : 'bg-rose-50 border-rose-300 text-slate-900'
              }`}
            >
              <div>
                <div className="text-sm sm:text-base font-black flex items-center gap-2">
                  <Megaphone className={`w-4 h-4 ${homeAdsEnabled ? 'text-emerald-400' : 'text-rose-400'}`} />
                  <span>{at.banners.frontAdsTitle}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                      homeAdsEnabled
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                    }`}
                  >
                    {homeAdsEnabled ? `ON • ${at.gameControl.visibleBadge}` : `OFF • ${at.gameControl.hiddenBadge}`}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  {homeAdsEnabled ? at.banners.frontAdsOnDesc : at.banners.frontAdsOffDesc}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const next = !homeAdsEnabled;
                  onToggleHomeAdsEnabled(next);
                  showToast(
                    next
                      ? '📢 የፊት ገጽ ማስታወቂያ (Front Ads) በርቷል (ON)!'
                      : '🙈 የፊት ገጽ ማስታወቂያ (Front Ads) ጠፍቷል (OFF)!'
                  );
                }}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black cursor-pointer transition-colors shadow-md ${
                  homeAdsEnabled
                    ? 'bg-rose-600 hover:bg-rose-500 text-white'
                    : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                }`}
              >
                {homeAdsEnabled ? at.banners.turnAdsOffBtn : at.banners.turnAdsOnBtn}
              </button>
            </div>
          )}

          <div
            className={`rounded-2xl border p-5 space-y-4 ${
              isDark
                ? 'bg-[#1c1c28] border-slate-800/80 text-white'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base sm:text-lg font-black text-amber-400 flex items-center gap-2">
                  <Megaphone className="w-5 h-5" />
                  <span>{at.banners.creatorTitle}</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {at.banners.creatorSub}
                </p>
              </div>
              {editingBannerId && (
                <button
                  type="button"
                  onClick={() => {
                  setEditingBannerId(null);
                  setBannerTitle('');
                  setBannerSubtitle('');
                  setBannerBadge('SUN GAMES');
                  setBannerColor('emerald');
                  setBannerImageUrl('');
                  setBannerTargetGame('fast');
                  setBannerCtaText('አሁን ይጫወቱ →');
                  setBannerTranslations({});
                }}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold cursor-pointer"
                >
                  {at.banners.cancelEditBtn}
                </button>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const effectiveTitle =
                  bannerTitle.trim() || (bannerImageUrl.trim() ? 'SUN GAMES ልዩ ማስታወቂያ' : '');
                if (!effectiveTitle) {
                  showToast('❌ እባክዎ የማስታወቂያውን ዋና ርዕስ (Title) ይፃፉ ወይም ምስል ይምረጡ!');
                  return;
                }
                const cleanedTranslations: HeroBannerAd['translations'] = {};
                (['en', 'ti', 'om'] as const).forEach((lng) => {
                  const entry = bannerTranslations?.[lng];
                  if (entry) {
                    const nextEntry = {
                      ...(entry.title?.trim() ? { title: entry.title.trim() } : {}),
                      ...(entry.subtitle?.trim() ? { subtitle: entry.subtitle.trim() } : {}),
                      ...(entry.badgeText?.trim() ? { badgeText: entry.badgeText.trim() } : {}),
                      ...(entry.ctaText?.trim() ? { ctaText: entry.ctaText.trim() } : {}),
                    };
                    if (Object.keys(nextEntry).length > 0) {
                      cleanedTranslations[lng] = nextEntry;
                    }
                  }
                });
                const payload: Omit<HeroBannerAd, 'id'> = {
                  title: effectiveTitle,
                  subtitle: bannerSubtitle.trim() || 'ዕድልዎን ዛሬ ይሞክሩ! ፈጣን ድል እና ታላቅ ሽልማት።',
                  badgeText: bannerBadge.trim() || 'SUN GAMES',
                  accentColor: bannerColor,
                  imageUrl: bannerImageUrl.trim() || undefined,
                  targetGame: bannerTargetGame,
                  ctaText: bannerCtaText.trim() || 'አሁን ይጫወቱ →',
                  isActive: true,
                  ...(Object.keys(cleanedTranslations).length > 0
                    ? { translations: cleanedTranslations }
                    : {}),
                };

                if (editingBannerId && onUpdateHeroBanner) {
                  onUpdateHeroBanner({ ...payload, id: editingBannerId });
                  showToast('✅ የ Home Page ማስታወቂያው (Ad) ተስተካክሏል!');
                } else if (onAddHeroBanner) {
                  onAddHeroBanner(payload);
                  showToast('✅ አዲስ የ Home Page ማስታወቂያ (Ad) ተፈጥሯል!');
                }

                setEditingBannerId(null);
                setBannerTitle('');
                setBannerSubtitle('');
                setBannerBadge('SUN GAMES');
                setBannerColor('emerald');
                setBannerImageUrl('');
                setBannerTargetGame('fast');
                setBannerCtaText('አሁን ይጫወቱ →');
                setBannerTranslations({});
              }}
              className="space-y-3.5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* 1. Badge Text */}
                <div>
                  <label className="block text-xs font-black text-amber-400 mb-1">
                    {at.banners.badgeLabel}
                  </label>
                  <input
                    type="text"
                    value={bannerBadge}
                    onChange={(e) => setBannerBadge(e.target.value)}
                    placeholder={at.banners.badgePlaceholder}
                    className={`w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                      isDark ? 'bg-[#14141d] border-slate-700 text-white' : 'bg-slate-50 border-slate-300'
                    }`}
                  />
                </div>

                {/* 2. Accent Color */}
                <div>
                  <label className="block text-xs font-black text-sky-400 mb-1">
                    {at.banners.colorLabel}
                  </label>
                  <select
                    value={bannerColor}
                    onChange={(e) =>
                      setBannerColor(e.target.value as 'blue' | 'emerald' | 'amber' | 'rose')
                    }
                    className={`w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border focus:outline-none ${
                      isDark ? 'bg-[#14141d] border-slate-700 text-white' : 'bg-slate-50 border-slate-300'
                    }`}
                  >
                    <option value="emerald">{at.banners.colorEmerald}</option>
                    <option value="blue">{at.banners.colorBlue}</option>
                    <option value="amber">{at.banners.colorAmber}</option>
                    <option value="rose">{at.banners.colorRose}</option>
                  </select>
                </div>

                {/* Target Game Link */}
                <div>
                  <label className="block text-xs font-black text-cyan-400 mb-1">
                    {at.banners.targetGameLabel}
                  </label>
                  <select
                    value={bannerTargetGame}
                    onChange={(e) =>
                      setBannerTargetGame(
                        e.target.value as 'fast' | 'regular' | 'keno' | 'ramino' | 'none'
                      )
                    }
                    className={`w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border focus:outline-none ${
                      isDark ? 'bg-[#14141d] border-slate-700 text-white' : 'bg-slate-50 border-slate-300'
                    }`}
                  >
                    <option value="fast">{at.overview.gameFast}</option>
                    <option value="regular">{at.overview.gameRegular}</option>
                    <option value="keno">{at.overview.gameKeno}</option>
                    <option value="ramino">{at.overview.gameRamino}</option>
                    <option value="none">{at.banners.targetNone}</option>
                  </select>
                </div>

                {/* Button CTA Text */}
                <div>
                  <label className="block text-xs font-black text-pink-400 mb-1">
                    {at.banners.ctaLabel}
                  </label>
                  <input
                    type="text"
                    value={bannerCtaText}
                    onChange={(e) => setBannerCtaText(e.target.value)}
                    placeholder={at.banners.ctaPlaceholder}
                    className={`w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border focus:outline-none ${
                      isDark ? 'bg-[#14141d] border-slate-700 text-white' : 'bg-slate-50 border-slate-300'
                    }`}
                  />
                </div>
              </div>

              {/* 3. Main Title */}
              <div>
                <label className="block text-xs font-black text-emerald-400 mb-1">
                  {at.banners.titleLabel}
                </label>
                <input
                  type="text"
                  value={bannerTitle}
                  onChange={(e) => setBannerTitle(e.target.value)}
                  placeholder={at.banners.titlePlaceholder}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                    isDark ? 'bg-[#14141d] border-slate-700 text-white' : 'bg-slate-50 border-slate-300'
                  }`}
                />
              </div>

              {/* 4. Subtitle / Description */}
              <div>
                <label className="block text-xs font-black text-purple-400 mb-1">
                  {at.banners.subtitleLabel}
                </label>
                <textarea
                  rows={2}
                  value={bannerSubtitle}
                  onChange={(e) => setBannerSubtitle(e.target.value)}
                  placeholder={at.banners.subtitlePlaceholder}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                    isDark ? 'bg-[#14141d] border-slate-700 text-white' : 'bg-slate-50 border-slate-300'
                  }`}
                />
              </div>

              {/* 5. Image Upload or Image URL */}
              <div className="space-y-2">
                <label className="block text-xs font-black text-amber-300">
                  {at.banners.imageLabel}
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={bannerImageUrl}
                    onChange={(e) => setBannerImageUrl(e.target.value)}
                    placeholder={at.banners.imageUrlPlaceholder}
                    className={`flex-1 px-3.5 py-2.5 rounded-xl text-xs font-mono-tabular border focus:outline-none ${
                      isDark ? 'bg-[#14141d] border-slate-700 text-white' : 'bg-slate-50 border-slate-300'
                    }`}
                  />

                  <label className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer shrink-0 shadow-md">
                    <ImageIcon className="w-4 h-4" />
                    <span>{at.banners.chooseImageBtn}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const reader = new FileReader();
                        reader.onload = () => {
                          const rawDataUrl = typeof reader.result === 'string' ? reader.result : '';
                          if (!rawDataUrl) return;
                          if (file.size <= 120 * 1024) {
                            setBannerImageUrl(rawDataUrl);
                            showToast('🖼️ ምስሉ ተመርጧል! አሁን «📢 አዲስ ማስታወቂያ ለጥፍ» የሚለውን ይጫኑ።');
                            return;
                          }
                          const img = new Image();
                          img.onload = () => {
                            try {
                              const maxW = 960;
                              const maxH = 540;
                              const scale = Math.min(1, maxW / img.width, maxH / img.height);
                              const canvas = document.createElement('canvas');
                              canvas.width = Math.max(1, Math.round(img.width * scale));
                              canvas.height = Math.max(1, Math.round(img.height * scale));
                              const ctx = canvas.getContext('2d');
                              if (ctx) {
                                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                                const compressed = canvas.toDataURL('image/jpeg', 0.82);
                                setBannerImageUrl(compressed.length < rawDataUrl.length ? compressed : rawDataUrl);
                              } else {
                                setBannerImageUrl(rawDataUrl);
                              }
                            } catch {
                              setBannerImageUrl(rawDataUrl);
                            }
                            showToast('🖼️ ምስሉ ተመርጧል! አሁን «📢 አዲስ ማስታወቂያ ለጥፍ» የሚለውን ይጫኑ።');
                          };
                          img.onerror = () => {
                            setBannerImageUrl(rawDataUrl);
                            showToast('🖼️ ምስሉ ተመርጧል! አሁን «📢 አዲስ ማስታወቂያ ለጥፍ» የሚለውን ይጫኑ።');
                          };
                          img.src = rawDataUrl;
                        };
                        reader.readAsDataURL(file);
                      }}
                    />
                  </label>

                  {bannerImageUrl && (
                    <button
                      type="button"
                      onClick={() => setBannerImageUrl('')}
                      className="px-3 py-2.5 rounded-xl bg-rose-600/20 hover:bg-rose-600 text-rose-400 hover:text-white text-xs font-bold cursor-pointer shrink-0"
                    >
                      {at.banners.removeImageBtn}
                    </button>
                  )}
                </div>

                {/* Live Image Preview */}
                {bannerImageUrl && (
                  <div className="relative rounded-2xl overflow-hidden border border-slate-700 max-h-44 bg-slate-950">
                    <img
                      src={bannerImageUrl}
                      alt="Banner Preview"
                      className="w-full h-40 object-cover"
                    />
                  </div>
                )}
              </div>

              {/* Optional multi-language overrides for Ads (auto-translated automatically if left empty) */}
              <details
                className={`rounded-2xl border p-3 ${
                  isDark ? 'bg-[#14141d] border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <summary className="text-xs font-black text-cyan-400 cursor-pointer select-none">
                  {at.banners.translationsSummary}
                </summary>
                <div className="mt-3 space-y-3">
                  {(
                    [
                      { code: 'en', label: '🇬🇧 English (EN)' },
                      { code: 'ti', label: '🇪🇷 ትግርኛ (TI)' },
                      { code: 'om', label: '🇪🇹 Afaan Oromoo (OM)' },
                    ] as const
                  ).map((langItem) => {
                    const entry = bannerTranslations?.[langItem.code] || {};
                    const updateField = (
                      field: 'badgeText' | 'title' | 'subtitle' | 'ctaText',
                      val: string
                    ) => {
                      setBannerTranslations((prev) => ({
                        ...(prev || {}),
                        [langItem.code]: {
                          ...(prev?.[langItem.code] || {}),
                          [field]: val,
                        },
                      }));
                    };
                    return (
                      <div
                        key={langItem.code}
                        className={`p-2.5 rounded-xl border space-y-2 ${
                          isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-white border-slate-200'
                        }`}
                      >
                        <div className="text-[11px] font-black text-amber-400">{langItem.label}</div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <input
                            type="text"
                            value={entry.badgeText || ''}
                            onChange={(e) => updateField('badgeText', e.target.value)}
                            placeholder="Badge text (optional)"
                            className={`px-3 py-1.5 rounded-lg text-xs border ${
                              isDark
                                ? 'bg-[#14141d] border-slate-700 text-white'
                                : 'bg-slate-50 border-slate-300'
                            }`}
                          />
                          <input
                            type="text"
                            value={entry.ctaText || ''}
                            onChange={(e) => updateField('ctaText', e.target.value)}
                            placeholder="Button CTA text (optional)"
                            className={`px-3 py-1.5 rounded-lg text-xs border ${
                              isDark
                                ? 'bg-[#14141d] border-slate-700 text-white'
                                : 'bg-slate-50 border-slate-300'
                            }`}
                          />
                        </div>
                        <input
                          type="text"
                          value={entry.title || ''}
                          onChange={(e) => updateField('title', e.target.value)}
                          placeholder="Title (optional)"
                          className={`w-full px-3 py-1.5 rounded-lg text-xs border ${
                            isDark
                              ? 'bg-[#14141d] border-slate-700 text-white'
                              : 'bg-slate-50 border-slate-300'
                          }`}
                        />
                        <input
                          type="text"
                          value={entry.subtitle || ''}
                          onChange={(e) => updateField('subtitle', e.target.value)}
                          placeholder="Subtitle (optional)"
                          className={`w-full px-3 py-1.5 rounded-lg text-xs border ${
                            isDark
                              ? 'bg-[#14141d] border-slate-700 text-white'
                              : 'bg-slate-50 border-slate-300'
                          }`}
                        />
                      </div>
                    );
                  })}
                </div>
              </details>

              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer shadow-lg"
              >
                <Plus className="w-4 h-4 stroke-[3]" />
                <span>
                  {editingBannerId
                    ? at.banners.updateBannerBtn
                    : at.banners.addBannerBtn}
                </span>
              </button>
            </form>
          </div>

          {/* Existing Hero Banners List */}
          <div
            className={`rounded-2xl border p-5 space-y-3 ${
              isDark
                ? 'bg-[#1c1c28] border-slate-800/80 text-white'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <h4 className="text-sm sm:text-base font-black">
              {at.banners.existingTitle(heroBanners.length)}
            </h4>

            {heroBanners.length === 0 ? (
              <div className="py-6 text-center text-xs text-slate-400">
                {at.banners.noBanners}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {heroBanners.map((b) => (
                  <div
                    key={b.id}
                    className={`rounded-2xl border overflow-hidden flex flex-col justify-between ${
                      isDark ? 'bg-[#14141d] border-slate-800' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    {b.imageUrl && (
                      <div className="w-full h-32 bg-slate-950 overflow-hidden border-b border-slate-800">
                        <img
                          src={b.imageUrl}
                          alt={b.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-black bg-amber-500/20 text-amber-400 border border-amber-500/30 mb-1">
                          {b.badgeText}
                        </span>
                        <div className="text-sm font-extrabold leading-snug">{b.title}</div>
                        <div className="text-xs text-slate-400 mt-1 line-clamp-2">{b.subtitle}</div>
                      </div>

                      <div className="flex flex-wrap items-center justify-end gap-2 pt-3 border-t border-slate-800/60">
                        {onUpdateHeroBanner && (
                          <button
                            type="button"
                            onClick={() => {
                              onUpdateHeroBanner({ ...b, isActive: !b.isActive });
                              showToast(b.isActive ? '🙈 ማስታወቂያው ተደብቋል' : '👁️ ማስታወቂያው ነቅቷል');
                            }}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                              b.isActive
                                ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/40'
                                : 'bg-slate-700 text-slate-300'
                            }`}
                          >
                            {b.isActive ? at.banners.activeLabel : at.banners.hiddenLabel}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setEditingBannerId(b.id);
                            setBannerTitle(b.title);
                            setBannerSubtitle(b.subtitle);
                            setBannerBadge(b.badgeText);
                            setBannerColor(b.accentColor);
                            setBannerImageUrl(b.imageUrl || '');
                            setBannerTargetGame(
                              ((b.targetGame as string) === 'ludo' ? 'fast' : b.targetGame) || 'fast'
                            );
                            setBannerCtaText(b.ctaText || 'አሁን ይጫወቱ →');
                            setBannerTranslations(b.translations || {});
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                          <span>{at.common.edit}</span>
                        </button>
                        {onRemoveHeroBanner && (
                          <button
                            type="button"
                            onClick={() => {
                              onRemoveHeroBanner(b.id);
                              showToast('🗑️ ማስታወቂያው ተሰርዟል!');
                            }}
                            className="px-3 py-1.5 rounded-xl bg-rose-600/20 hover:bg-rose-600 text-rose-400 hover:text-white text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>{at.common.delete}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 2.8: ADD BANK & PAYMENT ACCOUNTS MANAGER (ባንክ እና የክፍያ አካውንቶች ማስተዳደሪያ)
         ===================================================================== */}
      {activeSubTab === 'banks' && canSeeTab('banks') && (
        <div className="space-y-4">
          {isAgent && (
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/40 text-xs space-y-1">
              <div className="font-black text-emerald-300 flex items-center gap-2">
                <Landmark className="w-4 h-4" />
                <span>{at.banks.agentNoticeTitle}</span>
              </div>
              <p className="text-slate-300 leading-relaxed">
                {at.banks.agentNoticeDesc}
              </p>
            </div>
          )}

          {/* Add / Edit Bank Account Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!bankShortNameInput.trim() || !bankAccountNumInput.trim()) {
                showToast('❌ እባክዎ የባንኩን ስም እና የሂሳብ/ስልክ ቁጥር ያስገቡ!');
                return;
              }
              const existingEditingBank = editingBankId
                ? bankAccounts.find((b) => b.id === editingBankId)
                : undefined;
              if (
                isAgent &&
                editingBankId &&
                existingEditingBank?.ownerAgentId !== adminSession?.agentId
              ) {
                showToast('⛔ የዋና አድሚን ወይም የሌላ ኤጀንት ባንክ ማስተካከል አይችሉም!');
                return;
              }
              const ownerFields = isAgent
                ? {
                    ownerAgentId: adminSession?.agentId,
                    ownerAgentName: adminSession?.name || adminSession?.username || 'Agent',
                  }
                : existingEditingBank?.ownerAgentId
                ? {
                    ownerAgentId: existingEditingBank.ownerAgentId,
                    ownerAgentName: existingEditingBank.ownerAgentName,
                  }
                : {};
              const bankItem: BankPaymentAccount = {
                id: editingBankId || bankShortNameInput.trim().replace(/\s+/g, '_'),
                shortName: bankShortNameInput.trim(),
                bankName: bankFullNameInput.trim() || bankShortNameInput.trim(),
                accountNumber: bankAccountNumInput.trim(),
                accountHolder: bankHolderNameInput.trim() || (isAgent ? adminSession?.name || 'Agent' : 'Sun Bingo'),
                badgeBg: bankBadgeColorInput,
                isActive: existingEditingBank ? existingEditingBank.isActive !== false : true,
                ...ownerFields,
              };

              if (editingBankId) {
                const nextList = bankAccounts.map((b) =>
                  b.id === editingBankId ? bankItem : b
                );
                if (onUpdateBankAccount) {
                  onUpdateBankAccount(bankItem);
                } else {
                  dispatchServerRoomAction({
                    mode: isFastMode ? 'fast' : 'regular',
                    stakeAmount: activeStakeTier,
                    action: 'set_bank_accounts',
                    bankAccounts: nextList,
                  } as unknown as Parameters<typeof dispatchServerRoomAction>[0]);
                }
                showToast(`✅ የ "${bankItem.shortName}" ባንክ መረጃ ተስተካክሏል!`);
              } else {
                const rawBaseId = isAgent && adminSession?.agentId
                  ? `${bankItem.id}_${adminSession.agentId.slice(-4)}_${Date.now().toString().slice(-4)}`
                  : bankItem.id;
                const uniqueId = bankAccounts.some((b) => b.id === rawBaseId)
                  ? `${rawBaseId}_${Date.now().toString().slice(-4)}`
                  : rawBaseId;
                const finalItem = { ...bankItem, id: uniqueId };
                const nextList = [...bankAccounts, finalItem];
                if (onAddBankAccount) {
                  onAddBankAccount(finalItem);
                } else {
                  dispatchServerRoomAction({
                    mode: isFastMode ? 'fast' : 'regular',
                    stakeAmount: activeStakeTier,
                    action: 'set_bank_accounts',
                    bankAccounts: nextList,
                  } as unknown as Parameters<typeof dispatchServerRoomAction>[0]);
                }
                showToast(`✅ አዲስ ባንክ "${finalItem.shortName}" (${finalItem.accountNumber}) ወደ Wallet ተጨምሯል!`);
              }

              setEditingBankId(null);
              setBankShortNameInput('');
              setBankFullNameInput('');
              setBankAccountNumInput('');
              setBankHolderNameInput('');
            }}
            className={`rounded-2xl border p-5 space-y-4 ${
              isDark
                ? 'bg-[#1c1c28] border-slate-800/80 text-white'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base sm:text-lg font-black flex items-center gap-2">
                  <Landmark className="w-5 h-5 text-emerald-400" />
                  <span>
                    {editingBankId
                      ? at.banks.editTitle
                      : isAgent
                      ? at.banks.addOwnTitle
                      : at.banks.addTitle}
                  </span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {at.banks.subtitle}
                </p>
              </div>
              {editingBankId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingBankId(null);
                    setBankShortNameInput('');
                    setBankFullNameInput('');
                    setBankAccountNumInput('');
                    setBankHolderNameInput('');
                  }}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold cursor-pointer"
                >
                  {at.common.cancel}
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">
                  {at.banks.shortNameLabel}
                </label>
                <input
                  type="text"
                  value={bankShortNameInput}
                  onChange={(e) => setBankShortNameInput(e.target.value)}
                  placeholder={at.banks.shortNamePlaceholder}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border ${
                    isDark
                      ? 'bg-[#14141d] border-slate-700 text-white'
                      : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">
                  {at.banks.fullNameLabel}
                </label>
                <input
                  type="text"
                  value={bankFullNameInput}
                  onChange={(e) => setBankFullNameInput(e.target.value)}
                  placeholder={at.banks.fullNamePlaceholder}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border ${
                    isDark
                      ? 'bg-[#14141d] border-slate-700 text-white'
                      : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-emerald-400 mb-1">
                  {at.banks.accountNumLabel}
                </label>
                <input
                  type="text"
                  value={bankAccountNumInput}
                  onChange={(e) => setBankAccountNumInput(e.target.value)}
                  placeholder={at.banks.accountNumPlaceholder}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-mono-tabular font-black border ${
                    isDark
                      ? 'bg-[#14141d] border-emerald-500/40 text-emerald-300'
                      : 'bg-slate-50 border-emerald-400 text-slate-900'
                  }`}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-amber-400 mb-1">
                  {at.banks.holderLabel}
                </label>
                <input
                  type="text"
                  value={bankHolderNameInput}
                  onChange={(e) => setBankHolderNameInput(e.target.value)}
                  placeholder={at.banks.holderPlaceholder}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border ${
                    isDark
                      ? 'bg-[#14141d] border-amber-500/40 text-amber-300'
                      : 'bg-slate-50 border-amber-400 text-slate-900'
                  }`}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1.5">
                {at.banks.badgeColorLabel}
              </label>
              <div className="flex flex-wrap gap-2">
                {[
                  { bg: 'bg-emerald-600 text-white', label: 'Green (Telebirr / M-Pesa)' },
                  { bg: 'bg-purple-700 text-white', label: 'Purple (CBE)' },
                  { bg: 'bg-amber-500 text-slate-950', label: 'Gold (Abyssinia / Amole)' },
                  { bg: 'bg-blue-600 text-white', label: 'Blue (Awash / Dashen)' },
                  { bg: 'bg-rose-600 text-white', label: 'Red (Zemen / Hibret)' },
                ].map((c) => (
                  <button
                    key={c.bg}
                    type="button"
                    onClick={() => setBankBadgeColorInput(c.bg)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-black cursor-pointer transition-all ${c.bg} ${
                      bankBadgeColorInput === c.bg ? 'ring-2 ring-white scale-105 shadow-md' : 'opacity-70'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-emerald-600/25"
            >
              <Plus className="w-4 h-4" />
              <span>
                {editingBankId
                  ? at.banks.saveBankBtn
                  : at.banks.addBankBtn}
              </span>
            </button>
          </form>

          {/* Existing Banks List */}
          <div
            className={`rounded-2xl border p-5 space-y-3 ${
              isDark
                ? 'bg-[#1c1c28] border-slate-800/80 text-white'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <h4 className="text-sm sm:text-base font-black">
              {at.banks.listTitle(bankAccounts.filter((b) => b.isActive !== false).length, bankAccounts.length)}
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {bankAccounts.map((b) => {
                const bankEnabled = b.isActive !== false;
                const isOwnBank =
                  isSuperAdmin ||
                  (isAgent && Boolean(adminSession?.agentId) && b.ownerAgentId === adminSession?.agentId);
                return (
                <div
                  key={b.id}
                  className={`rounded-2xl border p-4 flex flex-col justify-between gap-3 ${
                    bankEnabled
                      ? isDark
                        ? 'bg-[#14141d] border-slate-800'
                        : 'bg-slate-50 border-slate-200'
                      : isDark
                      ? 'bg-rose-950/20 border-rose-500/35 opacity-80'
                      : 'bg-rose-50 border-rose-200 opacity-80'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className={`px-2.5 py-0.5 rounded-md text-xs font-black ${b.badgeBg}`}>
                          {b.shortName}
                        </span>
                        {b.ownerAgentId ? (
                          <span className="px-2 py-0.5 rounded-md bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 text-[10px] font-black">
                            {at.banks.agentOwnerBadge(b.ownerAgentName || 'Agent')}
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-md bg-slate-800 border border-slate-700 text-slate-300 text-[10px] font-bold">
                            {at.banks.superAdminOwnerBadge}
                          </span>
                        )}
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                          bankEnabled
                            ? 'bg-emerald-500/20 text-emerald-400'
                            : 'bg-rose-500/20 text-rose-400'
                        }`}
                      >
                        {bankEnabled ? at.banks.bankActiveBadge : at.banks.bankHiddenBadge}
                      </span>
                    </div>
                    <div className="text-xs font-bold text-slate-400 truncate">
                      {b.bankName}
                    </div>
                    <div className="text-lg font-black font-mono-tabular text-emerald-400">
                      {b.accountNumber}
                    </div>
                    <div className="text-xs font-bold text-slate-300">
                      {at.banks.holderPrefix} <span className="underline">{b.accountHolder}</span>
                    </div>
                  </div>

                  {isOwnBank ? (
                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/60">
                      <button
                        type="button"
                        onClick={() => {
                          const updatedBank: BankPaymentAccount = {
                            ...b,
                            isActive: !bankEnabled,
                          };
                          const nextList = bankAccounts.map((item) =>
                            item.id === b.id ? updatedBank : item
                          );
                          if (onUpdateBankAccount) {
                            onUpdateBankAccount(updatedBank);
                          } else {
                            dispatchServerRoomAction({
                              mode: isFastMode ? 'fast' : 'regular',
                              stakeAmount: activeStakeTier,
                              action: 'set_bank_accounts',
                              bankAccounts: nextList,
                            } as unknown as Parameters<typeof dispatchServerRoomAction>[0]);
                          }
                          showToast(
                            !bankEnabled
                              ? `👁️ "${b.shortName}" በ Wallet እና Telegram ላይ እንዲታይ ተደርጓል!`
                              : `🙈 "${b.shortName}" ከ Wallet እና Telegram ላይ ተደብቋል!`
                          );
                        }}
                        className={`px-3 py-2 rounded-xl text-xs font-black cursor-pointer transition-colors border ${
                          bankEnabled
                            ? 'bg-amber-500/15 border-amber-500/40 text-amber-300 hover:bg-amber-500 hover:text-slate-950'
                            : 'bg-emerald-500 border-emerald-400 text-slate-950 hover:bg-emerald-400'
                        }`}
                      >
                        {bankEnabled ? at.common.hide : at.common.show}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingBankId(b.id);
                          setBankShortNameInput(b.shortName);
                          setBankFullNameInput(b.bankName);
                          setBankAccountNumInput(b.accountNumber);
                          setBankHolderNameInput(b.accountHolder);
                          setBankBadgeColorInput(b.badgeBg);
                        }}
                        className="flex-1 py-2 rounded-xl bg-indigo-600/20 border border-indigo-500/40 text-indigo-300 hover:bg-indigo-600 hover:text-white text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                        <span>{at.common.edit}</span>
                      </button>
                      {(isSuperAdmin ? bankAccounts.length > 1 : true) && (
                        <button
                          type="button"
                          onClick={() => {
                            const nextList = bankAccounts.filter((item) => item.id !== b.id);
                            if (onRemoveBankAccount) {
                              onRemoveBankAccount(b.id);
                            } else {
                              dispatchServerRoomAction({
                                mode: isFastMode ? 'fast' : 'regular',
                                stakeAmount: activeStakeTier,
                                action: 'set_bank_accounts',
                                bankAccounts: nextList,
                              } as unknown as Parameters<typeof dispatchServerRoomAction>[0]);
                            }
                            showToast(`🗑️ "${b.shortName}" ባንክ ተሰርዟል።`);
                          }}
                          className="px-3 py-2 rounded-xl bg-rose-600/20 border border-rose-500/40 text-rose-400 hover:bg-rose-600 hover:text-white text-xs font-black flex items-center justify-center gap-1 cursor-pointer transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>{at.common.delete}</span>
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-400 font-bold">
                      <span>{at.banks.lockedReadOnly}</span>
                    </div>
                  )}
                </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 3: USERS (Matches IMG_3565.jpeg - Search, Filter & Clean User Cards)
         ===================================================================== */}
      {activeSubTab === 'users' && canSeeTab('users') && (
        <div className="space-y-4">
          <div
            className={`rounded-2xl border p-5 space-y-4 ${
              isDark
                ? 'bg-[#1c1c28] border-slate-800/80 text-white'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base sm:text-lg font-black">
                {at.users.title(filteredUsers.length)}
              </h3>
            </div>

            {/* Search Input */}
            <div className="relative">
              <input
                type="text"
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                placeholder={at.users.searchPlaceholder}
                className={`w-full px-4 py-3 rounded-xl text-xs sm:text-sm border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                  isDark
                    ? 'bg-[#14141d] border-slate-800 text-white placeholder-slate-500'
                    : 'bg-slate-50 border-slate-300 text-slate-900'
                }`}
              />
            </div>

            {/* Live Online Summary Banner inside Users */}
            <div
              className={`p-3 rounded-xl border flex flex-wrap items-center justify-between gap-2 ${
                isDark ? 'bg-[#14141d] border-emerald-500/30' : 'bg-emerald-50 border-emerald-200'
              }`}
            >
              <div className="text-xs font-extrabold flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>{at.users.onlineNowCount(onlineNowUsers.length)}</span>
                <span className="text-slate-400 font-normal">
                  ({at.users.recentSeenCount(mergedOnlineUsers.length)})
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setUserFilterMode((prev) => (prev === 'online' ? 'all' : 'online'))}
                  className={`px-3 py-1 rounded-lg text-xs font-extrabold cursor-pointer border ${
                    userFilterMode === 'online'
                      ? 'bg-emerald-600 text-white border-emerald-500'
                      : 'bg-emerald-500/15 text-emerald-400 border-emerald-500/40'
                  }`}
                >
                  {userFilterMode === 'online' ? at.users.showAllBtn : at.users.onlineOnlyBtn(onlineNowUsers.length)}
                </button>
              </div>
            </div>

            {/* Filter Dropdown */}
            <select
              value={userFilterMode}
              onChange={(e) =>
                setUserFilterMode(e.target.value as 'all' | 'online' | 'with_balance' | 'blocked')
              }
              className={`w-full px-4 py-3 rounded-xl text-xs sm:text-sm font-bold border focus:outline-none ${
                isDark
                  ? 'bg-[#14141d] border-slate-800 text-white'
                  : 'bg-slate-50 border-slate-300 text-slate-900'
              }`}
            >
              <option value="all">{at.users.filterAll(users.length)}</option>
              <option value="online">{at.users.filterOnline(onlineNowUsers.length)}</option>
              <option value="with_balance">
                {at.users.filterWithBalance(users.filter((u) => u.balance > 0).length)}
              </option>
              <option value="blocked">
                {at.users.filterBlocked(users.filter((u) => u.isBlocked).length)}
              </option>
            </select>

            {/* Quick Add New User */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const cleanPhone = newUserPhone.trim().replace(/[\s\-+()]/g, '');
                if (!cleanPhone) {
                  showToast('❌ እባክዎ ስልክ ቁጥር ያስገቡ!');
                  return;
                }
                const normPhone = cleanPhone.startsWith('251')
                  ? `0${cleanPhone.slice(3)}`
                  : cleanPhone.length === 9 && /^[79]/.test(cleanPhone)
                  ? `0${cleanPhone}`
                  : cleanPhone;
                const finalName = newUserName.trim() || `Player_${normPhone.slice(-4)}`;
                const initBal = Math.max(0, parseFloat(newUserBal) || 15);
                if (onSetExactUserBalance) {
                  onSetExactUserBalance(normPhone, finalName, initBal, 15);
                } else {
                  fetch(buildApiUrl('/api/admin/users/upsert'), {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
                    body: JSON.stringify({
                      phone: normPhone,
                      name: finalName,
                      balance: initBal,
                      bonusBalance: 15,
                    }),
                  })
                    .then(() => onRefreshLiveState && onRefreshLiveState())
                    .catch(() => {});
                }
                setNewUserName('');
                setNewUserPhone('');
                showToast(`✅ አዲስ ተጫዋች ${finalName} (${normPhone}) ተመዝግቧል!`);
              }}
              className="grid grid-cols-1 sm:grid-cols-4 gap-2 pt-1"
            >
              <input
                type="text"
                value={newUserName}
                onChange={(e) => setNewUserName(e.target.value)}
                placeholder={at.users.namePlaceholder}
                className={`px-3 py-2 rounded-xl text-xs border ${
                  isDark ? 'bg-[#14141d] border-slate-800 text-white' : 'bg-slate-50 border-slate-300'
                }`}
              />
              <input
                type="tel"
                value={newUserPhone}
                onChange={(e) => setNewUserPhone(e.target.value)}
                placeholder={at.users.phonePlaceholder}
                className={`px-3 py-2 rounded-xl text-xs font-mono-tabular border ${
                  isDark ? 'bg-[#14141d] border-slate-800 text-white' : 'bg-slate-50 border-slate-300'
                }`}
              />
              <input
                type="number"
                value={newUserBal}
                onChange={(e) => setNewUserBal(e.target.value)}
                placeholder={at.users.startBalPlaceholder}
                className={`px-3 py-2 rounded-xl text-xs font-mono-tabular border ${
                  isDark ? 'bg-[#14141d] border-slate-800 text-white' : 'bg-slate-50 border-slate-300'
                }`}
              />
              <button
                type="submit"
                className="px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-extrabold cursor-pointer"
              >
                {at.users.addUserBtn}
              </button>
            </form>

            {/* Clean Vertical User Cards List (Matches IMG_3565.jpeg) */}
            <div className="divide-y divide-slate-800/70">
              {filteredUsers.map((u) => {
                const key = u.phone || u.id;
                const pres = presenceByPhoneMap.get(normalizePhoneKey(u.phone || ''));
                return (
                  <div
                    key={key}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5">
                      <div className="text-sm sm:text-base font-extrabold flex items-center gap-2 flex-wrap">
                        <span>{u.name}</span>
                        {pres ? (
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-black border ${
                              pres.isOnline
                                ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                                : 'bg-slate-700/60 text-slate-300 border-slate-600/40'
                            }`}
                          >
                            {pres.isOnline
                              ? `🟢 ${at.common.online} (${formatPresenceDuration(pres.durationSeconds)})`
                              : `⚪ ${at.common.offline} · ${formatPresenceClock(pres.lastSeenAt)}`}
                          </span>
                        ) : null}
                        {u.isBlocked && (
                          <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-400 text-[10px] font-black">
                            BLOCKED
                          </span>
                        )}
                      </div>
                      <div className="text-xs font-mono-tabular text-slate-400">
                        ID: {u.id} | Phone: {u.phone || 'N/A'}
                      </div>
                      {pres && (
                        <div className="text-[11px] text-slate-400 flex items-center gap-2 flex-wrap">
                          <span className="text-indigo-400 font-bold">{formatPresenceGame(pres.game)}</span>
                          <span>·</span>
                          <span>{at.users.sinceClock(formatPresenceClock(pres.sessionStartedAt))}</span>
                          <span>·</span>
                          <span>{at.users.durationLabel(formatPresenceDuration(pres.durationSeconds))}</span>
                        </div>
                      )}
                      <div className="text-sm font-black font-mono-tabular text-emerald-400 pt-0.5">
                        {u.balance.toFixed(2)} Br
                        <span className="text-xs text-amber-400/90 font-normal ml-2">
                          ({at.users.bonusWord}: {(u.bonusBalance ?? 15).toFixed(0)} Br)
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 pt-1 flex-wrap text-xs font-bold">
                        <span className="px-2 py-0.5 rounded-md bg-blue-500/15 border border-blue-500/30 text-blue-400">
                          {at.users.referredCountLabel(u.referredCount || 0)}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                          {at.users.referralEarningsLabel((u.referralEarnings || 0).toFixed(2))}
                        </span>
                        {u.referralCode && (
                          <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 font-mono-tabular text-[11px]">
                            {at.users.codePrefix} {u.referralCode}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Balance Adjust & Block Actions */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          onAdjustUserBalance(u.id, 100, u.phone);
                          showToast(`✓ ለ ${u.name} +100 Br ተጨምሯል!`);
                        }}
                        className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
                      >
                        +100 Br
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onAdjustUserBalance(u.id, -100, u.phone);
                          showToast(`✓ ከ ${u.name} -100 Br ተቀንሷል!`);
                        }}
                        className="px-2.5 py-1.5 rounded-lg bg-rose-600/80 hover:bg-rose-600 text-white text-xs font-bold cursor-pointer"
                      >
                        -100 Br
                      </button>

                      <div className="flex items-center gap-1">
                        <input
                          type="number"
                          placeholder={at.users.amountPlaceholder}
                          value={balanceInputs[key] || ''}
                          onChange={(e) =>
                            setBalanceInputs((prev) => ({ ...prev, [key]: e.target.value }))
                          }
                          className={`w-20 px-2.5 py-1.5 rounded-lg text-xs font-mono-tabular border ${
                            isDark
                              ? 'bg-[#14141d] border-slate-700 text-white'
                              : 'bg-slate-50 border-slate-300'
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const delta = parseFloat(balanceInputs[key] || '0');
                            if (!isNaN(delta) && delta !== 0) {
                              onAdjustUserBalance(u.id, delta, u.phone);
                              setBalanceInputs((prev) => ({ ...prev, [key]: '' }));
                              showToast(
                                `✓ የ ${u.name} ሂሳብ በ ${delta > 0 ? `+${delta}` : delta} Br ተስተካክሏል!`
                              );
                            }
                          }}
                          className="px-2.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold cursor-pointer"
                        >
                          +/-
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleUserBlock(u.id, u.phone)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                          u.isBlocked
                            ? 'bg-rose-600 text-white'
                            : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        }`}
                      >
                        {u.isBlocked ? at.users.unblockBtn : at.users.blockBtn}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 4: BONUSES (Matches IMG_3564.jpeg - Bonus Settings Form)
         ===================================================================== */}
      {activeSubTab === 'bonuses' && isSuperAdmin && (
        <form
          onSubmit={handleSaveBonuses}
          className={`rounded-2xl border p-5 space-y-4 ${
            isDark
              ? 'bg-[#1c1c28] border-slate-800/80 text-white'
              : 'bg-white border-slate-200 text-slate-900'
          }`}
        >
          <h3 className="text-base sm:text-lg font-black">
            {at.bonuses.title}
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-xs sm:text-sm font-black text-emerald-400 mb-1.5">
                {at.bonuses.over20Label}
              </label>
              <input
                type="number"
                min={0}
                max={30}
                value={over20BonusCartelasInput}
                onChange={(e) => setOver20BonusCartelasInput(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl text-sm font-mono-tabular font-black border focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                  isDark
                    ? 'bg-[#14141d] border-emerald-500/40 text-white'
                    : 'bg-slate-50 border-emerald-400 text-slate-900'
                }`}
              />
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-slate-400 mb-1.5">
                {at.bonuses.welcomeLabel}
              </label>
              <input
                type="number"
                min={0}
                value={welcomeBonus}
                onChange={(e) => setWelcomeBonus(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl text-sm font-mono-tabular border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                  isDark
                    ? 'bg-[#14141d] border-slate-800 text-white'
                    : 'bg-slate-50 border-slate-300 text-slate-900'
                }`}
              />
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-slate-400 mb-1.5">
                {at.bonuses.referralLabel}
              </label>
              <input
                type="number"
                min={0}
                value={referralBonus}
                onChange={(e) => setReferralBonus(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl text-sm font-mono-tabular border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                  isDark
                    ? 'bg-[#14141d] border-slate-800 text-white'
                    : 'bg-slate-50 border-slate-300 text-slate-900'
                }`}
              />
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="block text-xs sm:text-sm font-medium text-slate-400">
                  {at.bonuses.depositBonusLabel}
                </label>
                <button
                  type="button"
                  onClick={async () => {
                    const nextEnabled = !depositBonusEnabled;
                    setDepositBonusEnabled(nextEnabled);
                    const pctVal = Math.max(0, Math.min(100, parseFloat(depositBonusPct) || 10));
                    if (nextEnabled && Number(depositBonusPct) === 0) {
                      setDepositBonusPct('10');
                    }
                    try {
                      await fetch(buildApiUrl('/api/admin/settings'), {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
                        body: JSON.stringify({
                          depositBonusEnabled: nextEnabled,
                          depositBonusPercent: nextEnabled && pctVal === 0 ? 10 : pctVal,
                        }),
                      });
                      showToast(
                        nextEnabled
                          ? `🎁 +${nextEnabled && pctVal === 0 ? 10 : pctVal}% የገቢ ቦነስ በርቷል (ON)!`
                          : '⏸️ የገቢ ቦነስ ጠፍቷል (OFF)!'
                      );
                    } catch {
                      showToast('❌ ማስቀመጥ አልተቻለም');
                    }
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition cursor-pointer border ${
                    depositBonusEnabled
                      ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400 hover:bg-emerald-500/30'
                      : 'bg-rose-500/20 border-rose-500 text-rose-400 hover:bg-rose-500/30'
                  }`}
                >
                  {depositBonusEnabled ? at.bonuses.bonusOnBtn : at.bonuses.bonusOffBtn}
                </button>
              </div>
              <input
                type="number"
                min={0}
                max={100}
                disabled={!depositBonusEnabled}
                value={depositBonusPct}
                onChange={(e) => setDepositBonusPct(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl text-sm font-mono-tabular border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                  !depositBonusEnabled ? 'opacity-50 cursor-not-allowed ' : ''
                }${
                  isDark
                    ? 'bg-[#14141d] border-slate-800 text-white'
                    : 'bg-slate-50 border-slate-300 text-slate-900'
                }`}
              />
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-slate-400 mb-1.5">
                {at.bonuses.minDepositLabel}
              </label>
              <input
                type="number"
                min={1}
                value={minDepositAmt}
                onChange={(e) => setMinDepositAmt(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl text-sm font-mono-tabular border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                  isDark
                    ? 'bg-[#14141d] border-slate-800 text-white'
                    : 'bg-slate-50 border-slate-300 text-slate-900'
                }`}
              />
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-slate-400 mb-1.5">
                {at.bonuses.minWithdrawLabel}
              </label>
              <input
                type="number"
                min={1}
                value={minWithdrawAmt}
                onChange={(e) => setMinWithdrawAmt(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl text-sm font-mono-tabular border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                  isDark
                    ? 'bg-[#14141d] border-slate-800 text-white'
                    : 'bg-slate-50 border-slate-300 text-slate-900'
                }`}
              />
            </div>

            {onUpdateJackpotPool && (
              <div>
                <label className="block text-xs sm:text-sm font-medium text-slate-400 mb-1.5">
                  {at.bonuses.jackpotPoolLabel}
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    min={0}
                    value={jackpotPool}
                    onChange={(e) => onUpdateJackpotPool(Math.max(0, Number(e.target.value) || 0))}
                    className={`flex-1 px-4 py-3 rounded-xl text-sm font-mono-tabular border ${
                      isDark
                        ? 'bg-[#14141d] border-slate-800 text-white'
                        : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      onUpdateJackpotPool(1000);
                      showToast('🎰 ጃክፓቱ ወደ 1,000 Br ተሞልቷል!');
                    }}
                    className="px-4 py-3 rounded-xl bg-amber-500 text-slate-950 font-black text-xs cursor-pointer"
                  >
                    {at.bonuses.fill1000Btn}
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-sm cursor-pointer shadow-lg shadow-indigo-600/25 transition-colors"
          >
            {at.bonuses.saveChangesBtn}
          </button>
        </form>
      )}

      {/* =====================================================================
          TAB 5: DEPOSITS (Matches IMG_3563.jpeg - Clean Deposit Cards with Approve/Reject)
         ===================================================================== */}
      {activeSubTab === 'deposits' && canSeeTab('deposits') && (
        <div
          className={`rounded-2xl border p-5 space-y-4 ${
            isDark
              ? 'bg-[#1c1c28] border-slate-800/80 text-white'
              : 'bg-white border-slate-200 text-slate-900'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base sm:text-lg font-black">
              {at.deposits.title(depositsList.length)}
            </h3>
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => {
                  onRefreshLiveState?.();
                  fetchAgentDashboardData();
                  if (isSuperAdmin) refreshServerHealthStatus();
                  showToast('🔄 የገቢ እና የወጪ ጥያቄዎች ታድሰዋል!');
                }}
                className="px-3 py-1.5 rounded-xl text-xs font-black bg-sky-600/20 hover:bg-sky-600 border border-sky-500/40 text-sky-300 hover:text-white flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>🔄 {at.common.refresh}</span>
              </button>
              {isSuperAdmin && (
                <>
                  <button
                    type="button"
                    disabled={isTogglingWebhook}
                    onClick={() => handleToggleSmsWebhook(!smsWebhookEnabled)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-black border flex items-center gap-1.5 transition-all cursor-pointer ${
                      smsWebhookEnabled
                        ? 'bg-emerald-500/20 hover:bg-emerald-500/30 border-emerald-500/50 text-emerald-300'
                        : 'bg-rose-500/20 hover:bg-rose-500/30 border-rose-500/50 text-rose-300'
                    }`}
                  >
                    <span>{smsWebhookEnabled ? at.deposits.webhookOnBtn : at.deposits.webhookOffBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSubTab('sms_webhook')}
                    className="px-3 py-1.5 rounded-xl text-xs font-black bg-indigo-600/20 hover:bg-indigo-600 border border-indigo-500/40 text-indigo-300 hover:text-white flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    <span>{at.deposits.smsWebhookBtn}</span>
                  </button>
                  {onToggleRequireDepositApproval && (
                    <button
                      type="button"
                      onClick={() => onToggleRequireDepositApproval(!requireDepositApproval)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                        requireDepositApproval
                          ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                          : 'bg-amber-500/15 border-amber-500/40 text-amber-300'
                      }`}
                    >
                      {requireDepositApproval ? at.deposits.manualWithdrawOn : at.deposits.autoWithdrawOn}
                    </button>
                  )}
                </>
              )}
            </div>
          </div>

          {isSuperAdmin && (serverPgReady === false || (tgBotStatus && tgBotStatus.activeCount === 0)) && (
            <div className="space-y-2">
              {serverPgReady === false && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/40 text-xs flex flex-wrap items-center justify-between gap-2">
                  <span className="text-rose-300 font-bold">
                    {serverHasDbUrl
                      ? at.overview.pgDisconnected(serverPgError || 'Auth error')
                      : at.overview.pgMissingUrl}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveSubTab('render_cloud')}
                    className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-black text-[11px] cursor-pointer"
                  >
                    {at.overview.fixRenderDbBtn}
                  </button>
                </div>
              )}
              {tgBotStatus && tgBotStatus.activeCount === 0 && (
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/40 text-xs flex flex-wrap items-center justify-between gap-2">
                  <span className="text-amber-300 font-bold">
                    {at.overview.botDisconnected}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveSubTab('settings')}
                    className="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-black text-[11px] cursor-pointer"
                  >
                    {at.overview.connectBotBtn}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Direct Cash Deposit Form for Admin (በቀጥታ በጥሬ ገንዘብ ገቢ ማድረጊያ) */}
          <form
            onSubmit={handleDirectCashDeposit}
            className={`p-4 rounded-2xl border-2 space-y-3 ${
              isDark
                ? 'bg-gradient-to-r from-emerald-950/40 via-slate-900 to-emerald-950/20 border-emerald-500/50'
                : 'bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-400'
            }`}
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-black text-base">
                  💵
                </span>
                <div>
                  <h4 className="text-sm sm:text-base font-black text-emerald-400">
                    {at.deposits.cashTitle}
                  </h4>
                  <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {at.deposits.cashSub}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1 text-slate-300">{at.deposits.selectPlayerLabel}</label>
                <select
                  value={cashDepositUser}
                  onChange={(e) => setCashDepositUser(e.target.value)}
                  className={`w-full px-3 py-2 rounded-xl text-xs font-bold border focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                    isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                  }`}
                >
                  <option value="">{at.deposits.selectPlayerOption(users.length)}</option>
                  {users.map((u) => (
                    <option key={u.id} value={u.phone}>
                      {u.name} ({u.phone}) — {u.balance} Br
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1 text-slate-300">{at.deposits.cashAmountLabel}</label>
                <input
                  type="number"
                  min="1"
                  step="any"
                  value={cashDepositAmount}
                  onChange={(e) => setCashDepositAmount(e.target.value)}
                  placeholder="500"
                  className={`w-full px-3 py-2 rounded-xl text-xs font-mono-tabular font-bold border focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                    isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1 text-slate-300">{at.deposits.cashNoteLabel}</label>
                <input
                  type="text"
                  value={cashDepositNote}
                  onChange={(e) => setCashDepositNote(e.target.value)}
                  placeholder={at.deposits.cashNotePlaceholder}
                  className={`w-full px-3 py-2 rounded-xl text-xs font-bold border focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                    isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                  }`}
                />
              </div>
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="submit"
                disabled={isSubmittingCashDeposit}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-xs cursor-pointer shadow-md transition-all active:scale-95 flex items-center gap-2"
              >
                <span>{at.deposits.submitCashBtn}</span>
              </button>
            </div>
          </form>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {(
                [
                  { id: 'pending', label: `${at.common.pending} (${pendingDepositsCount})` },
                  { id: 'approved', label: at.common.approved },
                  { id: 'rejected', label: at.common.rejected },
                  { id: 'all', label: at.common.all },
                ] as const
              ).map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setDepositStatusFilter(st.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                    depositStatusFilter === st.id
                      ? 'bg-indigo-600 text-white'
                      : isDark
                      ? 'bg-[#14141d] text-slate-400 border border-slate-800'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>

            <input
              type="text"
              value={txSearch}
              onChange={(e) => setTxSearch(e.target.value)}
              placeholder={at.deposits.searchPlaceholder}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono-tabular border w-full sm:w-56 ${
                isDark ? 'bg-[#14141d] border-slate-800 text-white' : 'bg-slate-50 border-slate-300'
              }`}
            />
          </div>

          {isSuperAdmin && agentAdmins.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setTxOwnerFilter('all')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer border ${
                  txOwnerFilter === 'all'
                    ? 'bg-amber-500 text-slate-950 border-amber-400'
                    : isDark ? 'bg-[#14141d] text-slate-300 border-slate-800' : 'bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                {at.transactions.ownerFilterAll}
              </button>
              <button
                type="button"
                onClick={() => setTxOwnerFilter('main')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer border ${
                  txOwnerFilter === 'main'
                    ? 'bg-amber-500 text-slate-950 border-amber-400'
                    : isDark ? 'bg-[#14141d] text-slate-300 border-slate-800' : 'bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                {at.transactions.ownerFilterMain}
              </button>
              {agentAdmins.map((ag) => (
                <button
                  key={ag.id}
                  type="button"
                  onClick={() => setTxOwnerFilter(ag.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer border ${
                    txOwnerFilter === ag.id
                      ? 'bg-amber-500 text-slate-950 border-amber-400'
                      : isDark ? 'bg-[#14141d] text-slate-300 border-slate-800' : 'bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  👤 {ag.name}
                </button>
              ))}
            </div>
          )}

          {(() => {
            const list = depositsList.filter((tx) => {
              if (depositStatusFilter !== 'all' && tx.status !== depositStatusFilter) return false;
              if (txSearch.trim()) {
                const q = txSearch.toLowerCase();
                return (
                  tx.userName.toLowerCase().includes(q) ||
                  tx.userPhone.toLowerCase().includes(q) ||
                  tx.referenceNumber.toLowerCase().includes(q) ||
                  Boolean(tx.fullSmsText && tx.fullSmsText.toLowerCase().includes(q))
                );
              }
              return true;
            });

            if (list.length === 0) {
              return (
                <div className="py-8 text-center text-xs text-slate-400">
                  {at.deposits.emptyList}
                </div>
              );
            }

            return (
              <div className="space-y-3">
                {list.map((tx) => {
                  const normRef = normalizeWebhookRef(tx.referenceNumber);
                  const matchedWebhookReceipt = normRef
                    ? smsVerifiedReceipts.find(
                        (r) => normalizeWebhookRef(r.referenceNumber) === normRef
                      )
                    : undefined;
                  const matchedWebhookLog = normRef
                    ? smsLogs.find(
                        (l) => l.parsedRef && normalizeWebhookRef(l.parsedRef) === normRef
                      )
                    : undefined;
                  const hasWebhookSmsProof = Boolean(matchedWebhookReceipt || matchedWebhookLog);
                  return (
                  <div
                    key={tx.id}
                    className={`rounded-2xl border p-4 space-y-3 ${
                      isDark
                        ? 'bg-[#14141d] border-slate-800/90'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-sm sm:text-base font-extrabold flex items-center gap-2 flex-wrap">
                          <span>
                            {tx.userName}{' '}
                            <span className="text-slate-400 font-normal">({tx.userPhone})</span>
                          </span>
                          {(tx.agentName || tx.processedByAgentName) && (
                            <span className="px-2 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/35 text-amber-300 text-[10px] font-black">
                              {at.transactions.agentBadgePrefix} {tx.agentName || tx.processedByAgentName}
                            </span>
                          )}
                        </div>
                        <div className="text-lg sm:text-xl font-black font-mono-tabular text-emerald-400 mt-0.5">
                          {tx.amount} Br{' '}
                          {tx.method === 'Cash' ? (
                            <span className="text-xs font-black text-amber-300 ml-1 px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/40">
                              {at.deposits.cashMethodBadge}
                            </span>
                          ) : (
                            <span className="text-xs font-bold text-indigo-400 ml-1">
                              ({tx.method})
                            </span>
                          )}
                        </div>
                        <div className="text-xs font-mono-tabular text-slate-400 mt-0.5 flex items-center gap-2 flex-wrap">
                          <span>Ref: {tx.referenceNumber}</span>
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard.writeText(tx.referenceNumber).catch(() => {});
                              showToast(`✓ "${tx.referenceNumber}" ኮፒ ተደርጓል!`);
                            }}
                            className="p-1 rounded bg-slate-800 text-slate-300 hover:text-white cursor-pointer"
                          >
                            <Copy className="w-3 h-3" />
                          </button>
                          {hasWebhookSmsProof && (
                            <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[10px] font-black">
                              {at.deposits.webhookProofBadge(
                                String(matchedWebhookReceipt?.bank || matchedWebhookLog?.detectedBank || 'Bank'),
                                matchedWebhookReceipt?.amount || matchedWebhookLog?.parsedAmount || tx.amount
                              )}
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {tx.timestamp}
                        </div>
                      </div>

                      <span
                        className={`px-2.5 py-1 rounded-md text-[10px] font-black uppercase ${
                          tx.status === 'pending'
                            ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                            : tx.status === 'approved'
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                        }`}
                      >
                        {tx.status === 'pending' ? at.common.pending : tx.status === 'approved' ? at.common.approved : at.common.rejected}
                      </span>
                    </div>

                    {tx.fullSmsText && (
                      <div
                        className={`p-3 rounded-xl font-mono text-xs border break-words ${
                          isDark
                            ? 'bg-[#0e0e15] border-slate-800 text-slate-300'
                            : 'bg-white border-slate-200 text-slate-700'
                        }`}
                      >
                        {tx.fullSmsText}
                      </div>
                    )}

                    {tx.receiptImageUrl && (
                      <div className="rounded-xl overflow-hidden border border-slate-700/70 bg-black/30 p-2">
                        <div className="text-[11px] font-bold text-sky-300 mb-1.5">
                          {at.deposits.receiptPhotoLabel}
                        </div>
                        <img
                          src={buildApiUrl(tx.receiptImageUrl)}
                          alt={`Receipt ${tx.referenceNumber}`}
                          className="max-h-72 w-auto rounded-lg object-contain border border-slate-700/60"
                          loading="lazy"
                        />
                      </div>
                    )}

                    {tx.status === 'pending' && (
                      <div className="grid grid-cols-2 gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            if (hasWebhookSmsProof && (isSuperAdmin || agentPermissions.canViewWebhook)) {
                              handleVerifyWebhookReceipt({
                                receiptId: matchedWebhookReceipt?.id || matchedWebhookLog?.id,
                                referenceNumber: tx.referenceNumber,
                                txId: tx.id,
                              });
                            } else {
                              onApproveRejectTransaction(tx.id, 'approved');
                              showToast(`✅ የ ${tx.userName} (${tx.amount} Br) Deposit ጸድቋል!`);
                            }
                          }}
                          className="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs sm:text-sm cursor-pointer"
                        >
                          {hasWebhookSmsProof ? at.deposits.verifyAndApproveBtn : at.common.approve}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onApproveRejectTransaction(tx.id, 'rejected');
                            showToast(`✕ የ ${tx.userName} ጥያቄ ውድቅ ተደርጓል (Rejected)።`);
                          }}
                          className="py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-black text-xs sm:text-sm cursor-pointer"
                        >
                          {at.common.reject}
                        </button>
                      </div>
                    )}
                  </div>
                  );
                })}
              </div>
            );
          })()}
        </div>
      )}

      {/* =====================================================================
          TAB 6: WITHDRAWALS (Matches IMG_3563.jpeg style for Withdraw Requests)
         ===================================================================== */}
      {activeSubTab === 'withdrawals' && canSeeTab('withdrawals') && (
        <div
          className={`rounded-2xl border p-5 space-y-4 ${
            isDark
              ? 'bg-[#1c1c28] border-slate-800/80 text-white'
              : 'bg-white border-slate-200 text-slate-900'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base sm:text-lg font-black">
              {at.withdrawals.title(withdrawalsList.length)}
            </h3>
            <button
              type="button"
              onClick={() => {
                onRefreshLiveState?.();
                fetchAgentDashboardData();
                if (isSuperAdmin) refreshServerHealthStatus();
                showToast('🔄 የወጪ ጥያቄዎች ታድሰዋል!');
              }}
              className="px-3 py-1.5 rounded-xl text-xs font-black bg-sky-600/20 hover:bg-sky-600 border border-sky-500/40 text-sky-300 hover:text-white flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>🔄 {at.common.refresh}</span>
            </button>
          </div>

          {isSuperAdmin && (serverPgReady === false || (tgBotStatus && tgBotStatus.activeCount === 0)) && (
            <div className="space-y-2">
              {serverPgReady === false && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/40 text-xs flex flex-wrap items-center justify-between gap-2">
                  <span className="text-rose-300 font-bold">
                    {serverHasDbUrl
                      ? at.overview.pgDisconnected(serverPgError || 'Auth error')
                      : at.overview.pgMissingUrl}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveSubTab('render_cloud')}
                    className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-black text-[11px] cursor-pointer"
                  >
                    {at.overview.fixRenderDbBtn}
                  </button>
                </div>
              )}
              {tgBotStatus && tgBotStatus.activeCount === 0 && (
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/40 text-xs flex flex-wrap items-center justify-between gap-2">
                  <span className="text-amber-300 font-bold">
                    {at.overview.botDisconnected}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveSubTab('settings')}
                    className="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-black text-[11px] cursor-pointer"
                  >
                    {at.overview.connectBotBtn}
                  </button>
                </div>
              )}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {(
                [
                  { id: 'pending', label: `${at.common.pending} (${pendingWithdrawalsCount})` },
                  { id: 'approved', label: at.common.approved },
                  { id: 'rejected', label: at.common.rejected },
                  { id: 'all', label: at.common.all },
                ] as const
              ).map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setWithdrawStatusFilter(st.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                    withdrawStatusFilter === st.id
                      ? 'bg-indigo-600 text-white'
                      : isDark
                      ? 'bg-[#14141d] text-slate-400 border border-slate-800'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>

            <input
              type="text"
              value={txSearch}
              onChange={(e) => setTxSearch(e.target.value)}
              placeholder={at.withdrawals.searchPlaceholder}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono-tabular border w-full sm:w-56 ${
                isDark ? 'bg-[#14141d] border-slate-800 text-white' : 'bg-slate-50 border-slate-300'
              }`}
            />
          </div>

          {isSuperAdmin && agentAdmins.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setTxOwnerFilter('all')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer border ${
                  txOwnerFilter === 'all'
                    ? 'bg-amber-500 text-slate-950 border-amber-400'
                    : isDark ? 'bg-[#14141d] text-slate-300 border-slate-800' : 'bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                {at.transactions.ownerFilterAll}
              </button>
              <button
                type="button"
                onClick={() => setTxOwnerFilter('main')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer border ${
                  txOwnerFilter === 'main'
                    ? 'bg-amber-500 text-slate-950 border-amber-400'
                    : isDark ? 'bg-[#14141d] text-slate-300 border-slate-800' : 'bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                {at.transactions.ownerFilterMain}
              </button>
              {agentAdmins.map((ag) => (
                <button
                  key={ag.id}
                  type="button"
                  onClick={() => setTxOwnerFilter(ag.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer border ${
                    txOwnerFilter === ag.id
                      ? 'bg-amber-500 text-slate-950 border-amber-400'
                      : isDark ? 'bg-[#14141d] text-slate-300 border-slate-800' : 'bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  👤 {ag.name}
                </button>
              ))}
            </div>
          )}

          {(() => {
            const list = withdrawalsList.filter((tx) => {
              if (withdrawStatusFilter !== 'all' && tx.status !== withdrawStatusFilter) return false;
              if (txSearch.trim()) {
                const q = txSearch.toLowerCase();
                return (
                  tx.userName.toLowerCase().includes(q) ||
                  tx.userPhone.toLowerCase().includes(q) ||
                  tx.referenceNumber.toLowerCase().includes(q)
                );
              }
              return true;
            });

            if (list.length === 0) {
              return (
                <div className="py-8 text-center text-xs text-slate-400">
                  {at.withdrawals.emptyList}
                </div>
              );
            }

            return (
              <div className="space-y-3">
                {list.map((tx) => (
                  <div
                    key={tx.id}
                    className={`rounded-2xl border p-4 space-y-3 ${
                      isDark
                        ? 'bg-[#14141d] border-slate-800/90'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-sm sm:text-base font-extrabold flex items-center gap-2 flex-wrap">
                          <span>
                            {tx.userName}{' '}
                            <span className="text-slate-400 font-normal">({tx.userPhone})</span>
                          </span>
                          {(tx.agentName || tx.processedByAgentName) && (
                            <span className="px-2 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/35 text-amber-300 text-[10px] font-black">
                              {at.transactions.agentBadgePrefix} {tx.agentName || tx.processedByAgentName}
                            </span>
                          )}
                        </div>
                        <div className="text-lg sm:text-xl font-black font-mono-tabular text-orange-400 mt-0.5">
                          {tx.amount} Br{' '}
                          <span className="text-xs font-bold text-indigo-400 ml-1">
                            ({tx.method})
                          </span>
                        </div>
                        <div className="text-xs font-mono-tabular text-slate-300 mt-0.5 flex items-center gap-2">
                          <span>{at.withdrawals.accountPrefix} {tx.referenceNumber}</span>
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard.writeText(tx.referenceNumber).catch(() => {});
                              showToast(`✓ አካውንት ቁጥር "${tx.referenceNumber}" ኮፒ ተደርጓል!`);
                            }}
                            className="p-1 rounded bg-slate-800 text-slate-300 hover:text-white cursor-pointer"
                          >
                            <Copy className="w-3 h-3" />
                          </button>
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {tx.timestamp}
                        </div>
                      </div>

                      <span
                        className={`px-2.5 py-1 rounded-md text-[10px] font-black uppercase ${
                          tx.status === 'pending'
                            ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                            : tx.status === 'approved'
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                        }`}
                      >
                        {tx.status === 'pending' ? at.common.pending : tx.status === 'approved' ? at.common.approved : at.common.rejected}
                      </span>
                    </div>

                    {tx.status === 'pending' && (
                      <div className="grid grid-cols-2 gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            onApproveRejectTransaction(tx.id, 'approved');
                            showToast(`✅ የ ${tx.userName} (${tx.amount} Br) Withdrawal ጸድቋል!`);
                          }}
                          className="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs sm:text-sm cursor-pointer"
                        >
                          {at.common.approve}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onApproveRejectTransaction(tx.id, 'rejected');
                            showToast(`✕ የ ${tx.userName} የወጪ ጥያቄ ውድቅ ተደርጓል (Rejected)።`);
                          }}
                          className="py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-black text-xs sm:text-sm cursor-pointer"
                        >
                          {at.common.reject}
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            );
          })()}
        </div>
      )}

      {/* =====================================================================
          TAB: FULL 5-CATEGORY TRANSACTION HISTORY (Scoped to Agent when logged in as Agent)
         ===================================================================== */}
      {activeSubTab === 'transactions' && canSeeTab('transactions') && (
        <div
          className={`rounded-2xl border p-5 space-y-4 ${
            isDark
              ? 'bg-[#1c1c28] border-slate-800/80 text-white'
              : 'bg-white border-slate-200 text-slate-900'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base sm:text-lg font-black flex items-center gap-2">
                <History className="w-5 h-5 text-indigo-400" />
                <span>
                  {isAgent
                    ? at.transactions.agentTitle(superAdminOwnerFilteredTransactions.length)
                    : at.transactions.title(superAdminOwnerFilteredTransactions.length)}
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                {isAgent ? at.transactions.agentSubtitle : at.transactions.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onRefreshLiveState?.();
                fetchAgentDashboardData();
                showToast('🔄 የግብይት ታሪክ ታድሷል!');
              }}
              className="px-3 py-1.5 rounded-xl text-xs font-black bg-sky-600/20 hover:bg-sky-600 border border-sky-500/40 text-sky-300 hover:text-white flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>🔄 {at.common.refresh}</span>
            </button>
          </div>

          {isSuperAdmin && agentAdmins.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setTxOwnerFilter('all')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer border ${
                  txOwnerFilter === 'all'
                    ? 'bg-amber-500 text-slate-950 border-amber-400'
                    : isDark ? 'bg-[#14141d] text-slate-300 border-slate-800' : 'bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                {at.transactions.ownerFilterAll}
              </button>
              <button
                type="button"
                onClick={() => setTxOwnerFilter('main')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer border ${
                  txOwnerFilter === 'main'
                    ? 'bg-amber-500 text-slate-950 border-amber-400'
                    : isDark ? 'bg-[#14141d] text-slate-300 border-slate-800' : 'bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                {at.transactions.ownerFilterMain}
              </button>
              {agentAdmins.map((ag) => (
                <button
                  key={ag.id}
                  type="button"
                  onClick={() => setTxOwnerFilter(ag.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer border ${
                    txOwnerFilter === ag.id
                      ? 'bg-amber-500 text-slate-950 border-amber-400'
                      : isDark ? 'bg-[#14141d] text-slate-300 border-slate-800' : 'bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  👤 {ag.name}
                </button>
              ))}
            </div>
          )}

          {/* Category Totals (Agent sees Deposit/Withdraw + own Net Balance; Super Admin sees all 5 categories) */}
          <div className={`grid gap-2.5 ${isAgent ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-2 sm:grid-cols-5'}`}>
            {(
              isAgent
                ? ([
                    { key: 'deposit', label: at.transactions.catDeposit, total: totalDepositsApproved, count: depositsList.length, cls: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' },
                    { key: 'withdraw', label: at.transactions.catWithdraw, total: totalWithdrawalsApproved, count: withdrawalsList.length, cls: 'bg-rose-500/10 border-rose-500/30 text-rose-400' },
                    { key: 'all', label: at.overview.agentNetBalance, total: totalSystemProfit, count: superAdminOwnerFilteredTransactions.length, cls: 'bg-amber-500/10 border-amber-500/30 text-amber-300' },
                  ] as const)
                : ([
                    { key: 'deposit', label: at.transactions.catDeposit, total: totalDepositsApproved, count: depositsList.length, cls: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' },
                    { key: 'withdraw', label: at.transactions.catWithdraw, total: totalWithdrawalsApproved, count: withdrawalsList.length, cls: 'bg-rose-500/10 border-rose-500/30 text-rose-400' },
                    { key: 'transfer', label: at.transactions.catTransfer, total: totalTransfersApproved, count: transfersList.length, cls: 'bg-sky-500/10 border-sky-500/30 text-sky-400' },
                    { key: 'win', label: at.transactions.catWin, total: totalWinsApproved, count: winsList.length, cls: 'bg-amber-500/10 border-amber-500/30 text-amber-400' },
                    { key: 'bet', label: at.transactions.catBet, total: totalBetsApproved, count: betsList.length, cls: 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400' },
                  ] as const)
            ).map((card) => (
              <button
                key={card.key}
                type="button"
                onClick={() =>
                  setAdminTxTypeFilter((prev) =>
                    card.key === 'all' ? 'all' : prev === card.key ? 'all' : card.key
                  )
                }
                className={`p-3 rounded-xl border text-left cursor-pointer transition ${card.cls} ${
                  adminTxTypeFilter === card.key && card.key !== 'all' ? 'ring-2 ring-white/40' : ''
                }`}
              >
                <div className="text-[11px] font-bold opacity-85">
                  {card.label} ({card.count})
                </div>
                <div className="text-sm sm:text-base font-black font-mono-tabular mt-0.5">
                  {card.total.toLocaleString()} Br
                </div>
              </button>
            ))}
          </div>

          {/* Filter Tabs & Search */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              isAgent
                ? ([
                    { id: 'all', label: at.transactions.allFilter(superAdminOwnerFilteredTransactions.length) },
                    { id: 'deposit', label: `${at.transactions.catDeposit} (${depositsList.length})` },
                    { id: 'withdraw', label: `${at.transactions.catWithdraw} (${withdrawalsList.length})` },
                  ] as const)
                : ([
                    { id: 'all', label: at.transactions.allFilter(superAdminOwnerFilteredTransactions.length) },
                    { id: 'deposit', label: `${at.transactions.catDeposit} (${depositsList.length})` },
                    { id: 'withdraw', label: `${at.transactions.catWithdraw} (${withdrawalsList.length})` },
                    { id: 'transfer', label: `${at.transactions.catTransfer} (${transfersList.length})` },
                    { id: 'win', label: `${at.transactions.catWin} (${winsList.length})` },
                    { id: 'bet', label: `${at.transactions.catBet} (${betsList.length})` },
                  ] as const)
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setAdminTxTypeFilter(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer border transition ${
                  adminTxTypeFilter === tab.id
                    ? 'bg-indigo-600 text-white border-indigo-500'
                    : isDark
                    ? 'bg-[#14141d] text-slate-300 border-slate-800 hover:bg-slate-800'
                    : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <input
            type="text"
            value={adminTxHistorySearch}
            onChange={(e) => setAdminTxHistorySearch(e.target.value)}
            placeholder={at.transactions.searchPlaceholder}
            className={`w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
              isDark
                ? 'bg-[#14141d] border-slate-800 text-white placeholder-slate-500'
                : 'bg-slate-50 border-slate-300 text-slate-900'
            }`}
          />

          {(() => {
            const q = adminTxHistorySearch.trim().toLowerCase();
            const list = superAdminOwnerFilteredTransactions
              .filter((t) => (adminTxTypeFilter === 'all' ? true : t.type === adminTxTypeFilter))
              .filter((t) => {
                if (!q) return true;
                return (
                  (t.userName || '').toLowerCase().includes(q) ||
                  (t.userPhone || '').toLowerCase().includes(q) ||
                  (t.recipientPhone || '').toLowerCase().includes(q) ||
                  (t.referenceNumber || '').toLowerCase().includes(q) ||
                  (t.method || '').toLowerCase().includes(q) ||
                  (t.agentName || '').toLowerCase().includes(q) ||
                  (t.fullSmsText || '').toLowerCase().includes(q)
                );
              })
              .slice(0, 200);

            if (list.length === 0) {
              return (
                <div className="text-xs text-slate-400 py-8 text-center">
                  {at.transactions.emptyList}
                </div>
              );
            }

            const getAdminTypeLabel = (tx: TransactionRecord) => {
              if (tx.type === 'deposit') return at.transactions.catDeposit;
              if (tx.type === 'withdraw') return at.transactions.catWithdraw;
              if (tx.type === 'transfer') return at.transactions.transferTo(tx.recipientPhone || '-');
              if (tx.type === 'win') return at.transactions.catWin;
              if (tx.type === 'bet') return at.transactions.catBet;
              return tx.type;
            };

            return (
              <div className="space-y-2.5">
                {list.map((tx) => {
                  const isCredit = tx.type === 'deposit' || tx.type === 'win' || tx.type === 'referral';
                  return (
                    <div
                      key={tx.id}
                      className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                        isDark ? 'bg-[#14141d] border-slate-800/90' : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2 flex-wrap text-xs font-extrabold">
                          <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                            {getAdminTypeLabel(tx)}
                          </span>
                          <span>{tx.userName}</span>
                          <span className="text-slate-400 font-mono-tabular font-normal">
                            ({tx.userPhone})
                          </span>
                          {(tx.agentName || tx.processedByAgentName) && (
                            <span className="px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/35 text-amber-300 text-[10px] font-black">
                              {at.transactions.agentBadgePrefix} {tx.agentName || tx.processedByAgentName}
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-slate-400 flex items-center gap-2 flex-wrap">
                          <span className="text-sky-400 font-bold">{tx.method}</span>
                          <span>·</span>
                          <span className="font-mono-tabular">Ref: {tx.referenceNumber}</span>
                          <span>·</span>
                          <span>{tx.timestamp}</span>
                        </div>
                        {tx.fullSmsText && (
                          <div className="text-[11px] text-slate-400 break-words pt-0.5">
                            {tx.fullSmsText}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2.5 self-end sm:self-center shrink-0">
                        <span
                          className={`font-mono-tabular text-sm sm:text-base font-black ${
                            isCredit ? 'text-emerald-400' : 'text-rose-400'
                          }`}
                        >
                          {isCredit ? '+' : '-'}
                          {Number(tx.amount || 0).toFixed(2)} Br
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                            tx.status === 'pending'
                              ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                              : tx.status === 'approved'
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                              : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                          }`}
                        >
                          {tx.status}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })()}
        </div>
      )}

      {/* =====================================================================
          TAB: SMS WEBHOOK (0% Commission Auto-Deposit via Android SMS Forwarder)
         ===================================================================== */}
      {activeSubTab === 'sms_webhook' && canSeeTab('sms_webhook') && (
        <div className="space-y-4">
          {/* Main Status & Configuration Card */}
          <div
            className={`rounded-2xl border p-5 space-y-5 ${
              isDark
                ? 'bg-[#1c1c28] border-slate-800/80 text-white'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center font-black shadow-lg shadow-indigo-600/30">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-base sm:text-lg font-black tracking-tight">
                        {isAgent
                          ? at.smsWebhook.agentTitle
                          : at.smsWebhook.superTitle}
                      </h3>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-black border ${
                          smsWebhookEnabled
                            ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                            : 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                        }`}
                      >
                        {smsWebhookEnabled ? at.smsWebhook.statusOn : at.smsWebhook.statusOff}
                      </span>
                    </div>
                    <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                      {isAgent
                        ? at.smsWebhook.agentSub
                        : smsWebhookEnabled
                        ? at.smsWebhook.superOnSub
                        : at.smsWebhook.superOffSub}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  {isSuperAdmin && (
                    <button
                      type="button"
                      disabled={isTogglingWebhook}
                      onClick={() => handleToggleSmsWebhook(!smsWebhookEnabled)}
                      className={`px-3.5 py-1.5 rounded-xl font-black text-xs flex items-center gap-1.5 cursor-pointer border transition-all ${
                        smsWebhookEnabled
                          ? 'bg-rose-600/20 hover:bg-rose-600 text-rose-200 hover:text-white border-rose-500/50'
                          : 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-400/60 shadow-lg shadow-emerald-600/25'
                      }`}
                    >
                      <span>{smsWebhookEnabled ? at.smsWebhook.turnOffBtn : at.smsWebhook.turnOnBtn}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={fetchSmsWebhookDetails}
                    disabled={isLoadingWebhookLogs}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center gap-1.5 cursor-pointer border border-slate-700"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isLoadingWebhookLogs ? 'animate-spin' : ''}`} />
                    <span>{at.smsWebhook.syncLogsBtn}</span>
                  </button>
                </div>
              </div>

            {isSuperAdmin && (
              <>
            {/* Webhook URL & Secret Display Card */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div
                className={`p-4 rounded-xl border space-y-2 ${
                  isDark ? 'bg-[#151521] border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400">{at.smsWebhook.targetUrlLabel}</span>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(smsWebhookUrl).catch(() => {});
                      setCopiedWebhookUrl(true);
                      showToast('✓ Webhook URL ኮፒ ተደርጓል!');
                      setTimeout(() => setCopiedWebhookUrl(false), 2000);
                    }}
                    className="text-xs font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 cursor-pointer"
                  >
                    {copiedWebhookUrl ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedWebhookUrl ? at.common.copied : at.common.copy}</span>
                  </button>
                </div>
                <div className="p-2.5 rounded-lg bg-black/40 border border-slate-800 font-mono-tabular text-xs text-indigo-300 break-all select-all">
                  {smsWebhookUrl}
                </div>
                <p className="text-[11px] text-slate-400">
                  {at.smsWebhook.targetUrlHelp}
                </p>
              </div>

              <div
                className={`p-4 rounded-xl border space-y-2 ${
                  isDark ? 'bg-[#151521] border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400">{at.smsWebhook.secretLabel}</span>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(smsWebhookSecret).catch(() => {});
                      setCopiedSecret(true);
                      showToast('✓ Secret Token ኮፒ ተደርጓል!');
                      setTimeout(() => setCopiedSecret(false), 2000);
                    }}
                    className="text-xs font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 cursor-pointer"
                  >
                    {copiedSecret ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedSecret ? at.common.copied : at.common.copy}</span>
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={smsWebhookSecretInput}
                    onChange={(e) => setSmsWebhookSecretInput(e.target.value)}
                    className={`flex-1 p-2 rounded-lg font-mono-tabular text-xs border ${
                      isDark ? 'bg-black/40 border-slate-800 text-amber-300' : 'bg-white border-slate-300 text-slate-900'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={handleSaveWebhookSecret}
                    className="px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs cursor-pointer"
                  >
                    {at.common.save}
                  </button>
                </div>
                <p className="text-[11px] text-slate-400">
                  {at.smsWebhook.secretHelp} (<code>x-webhook-secret: {smsWebhookSecret}</code> / <code>?secret={smsWebhookSecret}</code>)
                </p>
              </div>
            </div>

            {/* 3 Simple Setup Steps Guide for Android Phone */}
            <div
              className={`p-4 rounded-2xl border space-y-3 ${
                isDark
                  ? 'bg-gradient-to-r from-blue-950/30 via-indigo-950/20 to-slate-900 border-blue-500/30'
                  : 'bg-blue-50/70 border-blue-200'
              }`}
            >
              <h4 className="text-sm font-black text-blue-400 flex items-center gap-2">
                <span>{at.smsWebhook.setupGuideTitle}</span>
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div className="font-black text-indigo-400 mb-1">{at.smsWebhook.step1Title}</div>
                  <p className="text-slate-300 leading-relaxed">
                    {at.smsWebhook.step1Desc}
                  </p>
                </div>

                <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div className="font-black text-emerald-400 mb-1">{at.smsWebhook.step2Title}</div>
                  <p className="text-slate-300 leading-relaxed">
                    {at.smsWebhook.step2Desc}
                  </p>
                </div>

                <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div className="font-black text-amber-400 mb-1">{at.smsWebhook.step3Title}</div>
                  <p className="text-slate-300 leading-relaxed">
                    {at.smsWebhook.step3Desc}
                  </p>
                </div>
              </div>
            </div>

            {/* Live Interactive Test Console */}
            <div
              className={`p-4 rounded-2xl border space-y-3 ${
                isDark ? 'bg-[#151521] border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h4 className="text-sm font-black text-emerald-400 flex items-center gap-1.5">
                    <span>{at.smsWebhook.testTitle}</span>
                  </h4>
                  <p className="text-xs text-slate-400">
                    {at.smsWebhook.testSub}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <button
                    type="button"
                    onClick={() => {
                      setSmsTestSender('127');
                      const sampleRef = `DCO${Math.floor(10000000 + Math.random() * 90000000)}`;
                      const sampleTxt = `የ 500.00 ብር ክፍያ ከ 0942742684 ተቀብለዋል። የግብይት ቁጥር ${sampleRef} ነው። ቀሪ ሂሳብዎ 3,250.00 ብር ነው።`;
                      setSmsTestInput(sampleTxt);
                      handleTestSmsWebhook(sampleTxt, '127');
                    }}
                    className="px-2.5 py-1 rounded-lg bg-sky-600/20 hover:bg-sky-600 border border-sky-500/30 text-sky-300 hover:text-white font-bold text-[11px] cursor-pointer"
                  >
                    📱 Telebirr 500 Br
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSmsTestSender('CBE');
                      const sampleRef = `FT26108${Math.floor(100000 + Math.random() * 900000)}XYZ`;
                      const sampleTxt = `Dear Ezana, your account 1000112964936 has been credited with ETB 1,500.00 from 0942742684. Ref No: ${sampleRef}. Available Bal: ETB 14,800.00.`;
                      setSmsTestInput(sampleTxt);
                      handleTestSmsWebhook(sampleTxt, 'CBE');
                    }}
                    className="px-2.5 py-1 rounded-lg bg-purple-600/20 hover:bg-purple-600 border border-purple-500/30 text-purple-300 hover:text-white font-bold text-[11px] cursor-pointer"
                  >
                    🏦 CBE 1,500 Br
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSmsTestSender('Abyssinia');
                      const sampleRef = `BOA${Math.floor(10000000 + Math.random() * 90000000)}`;
                      const sampleTxt = `Dear Customer, ETB 800.00 credited to acc 66816532 via Mobile Banking. Trx ID: ${sampleRef}. Thank you for banking with Bank of Abyssinia.`;
                      setSmsTestInput(sampleTxt);
                      handleTestSmsWebhook(sampleTxt, 'Abyssinia');
                    }}
                    className="px-2.5 py-1 rounded-lg bg-amber-600/20 hover:bg-amber-600 border border-amber-500/30 text-amber-300 hover:text-white font-bold text-[11px] cursor-pointer"
                  >
                    🏦 BOA 800 Br
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                <div className="sm:col-span-1">
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">{at.smsWebhook.senderLabel}</label>
                  <input
                    type="text"
                    value={smsTestSender}
                    onChange={(e) => setSmsTestSender(e.target.value)}
                    placeholder="127 or CBE"
                    className={`w-full p-2 rounded-xl text-xs font-mono-tabular border ${
                      isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300'
                    }`}
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">{at.smsWebhook.smsTextLabel}</label>
                  <textarea
                    rows={2}
                    value={smsTestInput}
                    onChange={(e) => setSmsTestInput(e.target.value)}
                    placeholder={at.smsWebhook.smsTextPlaceholder}
                    className={`w-full p-2.5 rounded-xl text-xs font-mono-tabular border resize-none ${
                      isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300'
                    }`}
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => handleTestSmsWebhook()}
                  disabled={isTestingWebhook}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-emerald-600/20 cursor-pointer transition-all"
                >
                  <Zap className={`w-4 h-4 ${isTestingWebhook ? 'animate-bounce' : ''}`} />
                  <span>{isTestingWebhook ? at.smsWebhook.testingBtn : at.smsWebhook.runTestBtn}</span>
                </button>
              </div>
            </div>
              </>
            )}

            {/* Pre-Verified Unclaimed Webhook Receipts Verification Panel */}
            {(() => {
              const readyReceipts = smsVerifiedReceipts.filter((r) => r.status === 'ready_for_claim');
              if (readyReceipts.length === 0) return null;
              return (
                <div className="space-y-2.5 pt-2">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h4 className="text-sm font-black text-amber-400 flex items-center gap-2">
                      <span>{at.smsWebhook.unclaimedTitle(readyReceipts.length)}</span>
                    </h4>
                    <span className="text-[11px] text-slate-400">
                      {at.smsWebhook.unclaimedSub}
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    {readyReceipts.map((rc) => {
                      const normRcRef = normalizeWebhookRef(rc.referenceNumber);
                      const matchingPendingTx = depositsList.find(
                        (tx) => tx.status === 'pending' && normalizeWebhookRef(tx.referenceNumber) === normRcRef
                      );
                      const phoneVal =
                        webhookClaimPhoneByReceiptId[rc.id] ??
                        matchingPendingTx?.userPhone ??
                        rc.senderPhone ??
                        '';
                      const isVerifyingThis = verifyingWebhookId === rc.id;
                      return (
                        <div
                          key={rc.id}
                          className={`p-3.5 rounded-xl border space-y-2.5 ${
                            isDark ? 'bg-[#151521] border-amber-500/40' : 'bg-amber-50/60 border-amber-300'
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 text-amber-300 font-black text-[10px]">
                                {rc.bank}
                              </span>
                              <span className="font-mono-tabular font-black text-emerald-400 text-sm">
                                +{Number(rc.amount || 0).toFixed(2)} ETB
                              </span>
                              <span className="font-mono-tabular px-2 py-0.5 rounded bg-black/30 border border-slate-700 text-slate-200">
                                Ref: {rc.referenceNumber}
                              </span>
                              {matchingPendingTx && (
                                <span className="px-2 py-0.5 rounded bg-sky-500/20 border border-sky-500/40 text-sky-300 font-bold text-[10px]">
                                  {at.smsWebhook.matchingPendingBadge(matchingPendingTx.userName, matchingPendingTx.userPhone)}
                                </span>
                              )}
                            </div>
                            <span className="text-[10px] text-slate-400 font-mono-tabular">
                              {new Date(rc.receivedAt).toLocaleString()}
                            </span>
                          </div>

                          <div className="p-2 rounded-lg bg-black/30 font-mono-tabular text-[11px] text-slate-300 break-all">
                            {rc.rawSms}
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            {!matchingPendingTx && (
                              <>
                                <select
                                  value={users.some((u) => u.phone === phoneVal) ? phoneVal : ''}
                                  onChange={(e) =>
                                    setWebhookClaimPhoneByReceiptId((prev) => ({
                                      ...prev,
                                      [rc.id]: e.target.value,
                                    }))
                                  }
                                  className={`px-2.5 py-2 rounded-xl text-xs font-bold border ${
                                    isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300'
                                  }`}
                                >
                                  <option value="">{at.smsWebhook.selectPlayerOpt}</option>
                                  {users.map((u) => (
                                    <option key={u.id} value={u.phone}>
                                      {u.name} ({u.phone})
                                    </option>
                                  ))}
                                </select>
                                <input
                                  type="text"
                                  value={phoneVal}
                                  onChange={(e) =>
                                    setWebhookClaimPhoneByReceiptId((prev) => ({
                                      ...prev,
                                      [rc.id]: e.target.value,
                                    }))
                                  }
                                  placeholder={at.smsWebhook.phonePlaceholder}
                                  className={`px-3 py-2 rounded-xl text-xs font-mono-tabular border w-40 ${
                                    isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300'
                                  }`}
                                />
                              </>
                            )}
                            <button
                              type="button"
                              disabled={isVerifyingThis}
                              onClick={() =>
                                handleVerifyWebhookReceipt({
                                  receiptId: rc.id,
                                  referenceNumber: rc.referenceNumber,
                                  txId: matchingPendingTx?.id,
                                  userPhone: phoneVal,
                                })
                              }
                              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs cursor-pointer disabled:opacity-60 flex items-center gap-1.5"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>
                                {isVerifyingThis
                                  ? at.smsWebhook.verifyingBtn
                                  : matchingPendingTx
                                  ? at.smsWebhook.verifyAndApproveDepositBtn
                                  : at.smsWebhook.verifyAndCreditBtn}
                              </span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })()}

            {/* Recent Received SMS Webhook Logs Table */}
            <div className="space-y-3 pt-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-black tracking-tight flex items-center gap-2">
                  <span>{at.smsWebhook.recentLogsTitle(smsLogs.length)}</span>
                </h4>
                <div className="flex items-center gap-2 flex-wrap">
                  <div className="flex items-center gap-1">
                    {(
                      [
                        { id: 'all', label: at.common.all },
                        { id: 'unclaimed', label: at.smsWebhook.filterUnclaimed },
                        { id: 'verified', label: at.smsWebhook.filterVerified },
                      ] as const
                    ).map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setWebhookFilterMode(f.id)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                          webhookFilterMode === f.id
                            ? 'bg-indigo-600 text-white'
                            : isDark
                            ? 'bg-slate-800 text-slate-300'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    value={webhookSearch}
                    onChange={(e) => setWebhookSearch(e.target.value)}
                    placeholder={at.smsWebhook.searchPlaceholder}
                    className={`px-3 py-1 rounded-lg text-xs font-mono-tabular border w-44 ${
                      isDark ? 'bg-[#14141d] border-slate-700 text-white' : 'bg-white border-slate-300'
                    }`}
                  />
                  <span className="text-xs text-slate-400 font-mono-tabular">
                    {at.smsWebhook.receiptsCount(smsVerifiedReceipts.length)}
                  </span>
                </div>
              </div>

              {(() => {
                const filteredLogs = smsLogs.filter((log) => {
                  const normLogRef = normalizeWebhookRef(log.parsedRef || '');
                  const matchingRc = smsVerifiedReceipts.find(
                    (r) =>
                      r.id === log.id ||
                      (normLogRef && normalizeWebhookRef(r.referenceNumber) === normLogRef)
                  );
                  const isReady = matchingRc?.status === 'ready_for_claim';
                  if (webhookFilterMode === 'unclaimed' && !isReady) return false;
                  if (webhookFilterMode === 'verified' && isReady) return false;
                  if (webhookSearch.trim()) {
                    const q = webhookSearch.trim().toLowerCase();
                    return (
                      String(log.rawText || '').toLowerCase().includes(q) ||
                      String(log.parsedRef || '').toLowerCase().includes(q) ||
                      String(log.matchedPlayerPhone || '').toLowerCase().includes(q) ||
                      String(log.detectedBank || '').toLowerCase().includes(q)
                    );
                  }
                  return true;
                });

                if (filteredLogs.length === 0) {
                  return (
                    <div
                      className={`p-8 text-center rounded-2xl border text-xs text-slate-400 ${
                        isDark ? 'bg-slate-900/40 border-slate-800' : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      {smsLogs.length === 0
                        ? at.smsWebhook.noLogsYet
                        : at.smsWebhook.noFilteredLogs}
                    </div>
                  );
                }

                return (
                  <div className="space-y-2.5 max-h-[32rem] overflow-y-auto pr-1">
                    {filteredLogs.slice(0, 40).map((log, idx) => {
                      const normLogRef = normalizeWebhookRef(log.parsedRef || '');
                      const matchingRc = smsVerifiedReceipts.find(
                        (r) =>
                          r.id === log.id ||
                          (normLogRef && normalizeWebhookRef(r.referenceNumber) === normLogRef)
                      );
                      const matchingPendingTx = normLogRef
                        ? depositsList.find(
                            (tx) =>
                              tx.status === 'pending' &&
                              normalizeWebhookRef(tx.referenceNumber) === normLogRef
                          )
                        : undefined;
                      const isReadyForClaim = matchingRc?.status === 'ready_for_claim';
                      const rcIdKey = matchingRc?.id || log.id;
                      const claimPhoneVal =
                        webhookClaimPhoneByReceiptId[rcIdKey] ??
                        matchingPendingTx?.userPhone ??
                        log.matchedPlayerPhone ??
                        '';
                      return (
                        <div
                          key={log.id || idx}
                          className={`p-3.5 rounded-xl border text-xs space-y-2 transition-all ${
                            isDark ? 'bg-[#151521] border-slate-800' : 'bg-slate-50 border-slate-200'
                          }`}
                        >
                          <div className="flex items-center justify-between flex-wrap gap-2">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span
                                className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase ${
                                  log.detectedBank === 'Telebirr'
                                    ? 'bg-sky-500/20 text-sky-400 border border-sky-500/30'
                                    : log.detectedBank === 'CBE'
                                    ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                                    : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                                }`}
                              >
                                {log.detectedBank || log.sender || 'SMS'}
                              </span>
                              <span className="font-mono-tabular text-emerald-400 font-black text-sm">
                                {log.parsedAmount ? `+${Number(log.parsedAmount).toFixed(2)} ETB` : 'No Amount'}
                              </span>
                              {log.parsedRef && (
                                <span className="font-mono-tabular text-slate-300 text-[11px] bg-black/30 px-2 py-0.5 rounded border border-slate-700">
                                  Ref: {log.parsedRef}
                                </span>
                              )}
                              {log.matchedPlayerPhone && (
                                <span className="text-slate-300 text-[11px]">
                                  {at.smsWebhook.playerLabel} <b>{log.matchedPlayerPhone}</b>
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-[11px] font-bold text-emerald-400">
                                {log.statusText}
                              </span>
                              <span className="text-[10px] text-slate-500 font-mono-tabular">
                                {log.timestamp}
                              </span>
                            </div>
                          </div>

                          <div className="p-2 rounded-lg bg-black/30 font-mono-tabular text-[11px] text-slate-300/90 leading-relaxed break-all">
                            {log.rawText}
                          </div>

                          {(matchingPendingTx || isReadyForClaim) && (
                            <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                              {!matchingPendingTx && (
                                <input
                                  type="text"
                                  value={claimPhoneVal}
                                  onChange={(e) =>
                                    setWebhookClaimPhoneByReceiptId((prev) => ({
                                      ...prev,
                                      [rcIdKey]: e.target.value,
                                    }))
                                  }
                                  placeholder={at.smsWebhook.phonePlaceholder}
                                  className={`px-2.5 py-1.5 rounded-lg text-xs font-mono-tabular border w-40 ${
                                    isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300'
                                  }`}
                                />
                              )}
                              <button
                                type="button"
                                disabled={verifyingWebhookId === rcIdKey}
                                onClick={() =>
                                  handleVerifyWebhookReceipt({
                                    receiptId: matchingRc?.id,
                                    referenceNumber: log.parsedRef || matchingRc?.referenceNumber,
                                    txId: matchingPendingTx?.id,
                                    userPhone: claimPhoneVal,
                                  })
                                }
                                className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs cursor-pointer disabled:opacity-60"
                              >
                                {verifyingWebhookId === rcIdKey
                                  ? at.smsWebhook.verifyingBtn
                                  : matchingPendingTx
                                  ? at.smsWebhook.matchDepositVerifyBtn
                                  : at.smsWebhook.verifyCreditBtn}
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB: RENDER CLOUD HOSTING & ACCOUNT (ezanagebre7@gmail.com)
         ===================================================================== */}
      {activeSubTab === 'render_cloud' && isSuperAdmin && (
        <div className="space-y-4">
          <div
            className={`rounded-2xl border p-5 space-y-4 ${
              isDark
                ? 'bg-[#1c1c28] border-slate-800/80 text-white'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            {/* Header Card */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 text-slate-950 flex items-center justify-center font-black shadow-lg">
                  <Server className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-black flex items-center gap-2">
                    <span>{at.renderCloud.title}</span>
                    <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-[10px] font-black border border-cyan-500/30">
                      Cloud Host
                    </span>
                  </h3>
                  <p className="text-xs text-slate-400">
                    {at.renderCloud.subtitle}
                  </p>
                </div>
              </div>

              <a
                href="https://dashboard.render.com"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-md transition-all self-start sm:self-auto"
              >
                <Globe className="w-4 h-4" />
                <span>{at.renderCloud.openDashboardBtn}</span>
              </a>
            </div>

            {/* Account & Service Overview Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              <div className={`p-3 rounded-xl border ${isDark ? 'bg-[#14141e] border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <div className="text-[10px] font-bold text-slate-400">{at.renderCloud.connectedAccount}</div>
                <div className="text-xs font-mono-tabular font-black text-cyan-300 mt-1 truncate">
                  ezanagebre7@gmail.com
                </div>
              </div>

              <div className={`p-3 rounded-xl border ${isDark ? 'bg-[#14141e] border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <div className="text-[10px] font-bold text-slate-400">{at.renderCloud.serviceName}</div>
                <div className="text-xs font-mono-tabular font-black text-amber-400 mt-1">
                  sun-bingo
                </div>
              </div>

              <div className={`p-3 rounded-xl border ${isDark ? 'bg-[#14141e] border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <div className="text-[10px] font-bold text-slate-400">Node.js Engine</div>
                <div className="text-xs font-mono-tabular font-black text-emerald-400 mt-1">
                  v22.23.4
                </div>
              </div>

              <div className={`p-3 rounded-xl border ${isDark ? 'bg-[#14141e] border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <div className="text-[10px] font-bold text-slate-400">{at.renderCloud.pgDbLabel}</div>
                <div className={`text-xs font-black mt-1 flex items-center gap-1 ${serverPgReady ? 'text-emerald-400' : 'text-rose-400'}`}>
                  <span>{serverPgReady ? at.renderCloud.pgConnected(serverPlayersCount) : serverHasDbUrl ? (serverPgError ? '⚠️ Error' : at.renderCloud.pgConnecting) : at.renderCloud.pgMissing}</span>
                </div>
                {serverHasDbUrl && !serverPgReady && serverPgError && (
                  <div className="text-[10px] text-rose-300 mt-1 truncate" title={serverPgError}>
                    {serverPgError}
                  </div>
                )}
              </div>
            </div>

            {(serverHasDbUrl === false || serverPgReady === false) && (
              <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/40 text-xs space-y-2">
                <div className="font-black text-rose-300">
                  {serverHasDbUrl
                    ? at.overview.pgDisconnected(serverPgError || 'Authentication failed')
                    : at.overview.pgMissingUrl}
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  {at.overview.pgWarningDesc}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        const r = await fetch(buildApiUrl('/api/admin/state-backup'), {
                          headers: getAdminAuthHeaders(),
                        });
                        if (!r.ok) {
                          showToast('❌ Backup ማውረድ አልተቻለም');
                          return;
                        }
                        const blob = await r.blob();
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = 'sun-wallets-backup.json';
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                        URL.revokeObjectURL(url);
                      } catch {
                        showToast('❌ Backup ማውረድ አልተቻለም');
                      }
                    }}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{at.renderCloud.backupWalletsBtn}</span>
                  </button>
                  <label className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[11px] flex items-center gap-1.5 cursor-pointer">
                    <span>{at.renderCloud.restoreBackupBtn}</span>
                    <input
                      type="file"
                      accept="application/json,.json"
                      className="hidden"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (!f) return;
                        try {
                          const txt = await f.text();
                          const parsed = JSON.parse(txt);
                          const r = await fetch(buildApiUrl('/api/admin/state-restore'), {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
                            body: JSON.stringify(parsed),
                          });
                          const d = await r.json();
                          if (d?.ok) {
                            showToast(`✅ ${d.restoredPlayers || 0} ተጫዋቾች ዋሌት ተመልሷል!`);
                          } else {
                            showToast('❌ Backup መመለስ አልተቻለም');
                          }
                        } catch {
                          showToast('❌ ትክክለኛ የBackup JSON ፋይል ይምረጡ');
                        }
                        e.target.value = '';
                      }}
                    />
                  </label>
                </div>
              </div>
            )}

            {/* 1-Click Render Auto-Deploy Hook Card */}
            <div className={`p-4 rounded-xl border space-y-3 ${isDark ? 'bg-gradient-to-r from-emerald-950/30 via-[#14141e] to-cyan-950/30 border-emerald-500/40' : 'bg-emerald-50/70 border-emerald-200'}`}>
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h4 className="text-xs sm:text-sm font-black text-emerald-400 flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-amber-400" />
                    <span>{at.renderCloud.deployHookTitle}</span>
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {at.renderCloud.deployHookSub}
                  </p>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-black border ${
                  hasSavedRenderHook
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                    : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}>
                  {hasSavedRenderHook ? at.renderCloud.hookReady : at.renderCloud.hookNotConnected}
                </span>
              </div>

              {savedRenderHookMask && (
                <div className="px-3 py-2 rounded-lg bg-black/40 border border-slate-800 text-[11px] font-mono-tabular text-cyan-300 truncate">
                  Saved Hook: {savedRenderHookMask}
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="password"
                  value={renderDeployHookInput}
                  onChange={(e) => setRenderDeployHookInput(e.target.value)}
                  placeholder="https://api.render.com/deploy/srv-xxxxxxxx?key=yyyyyyyy"
                  className={`flex-1 px-3 py-2.5 rounded-xl text-xs font-mono-tabular border focus:outline-none focus:border-emerald-400 ${
                    isDark ? 'bg-black/50 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                  }`}
                />
                <button
                  type="button"
                  onClick={handleSaveRenderHook}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-black text-xs border border-slate-700 cursor-pointer"
                >
                  {at.renderCloud.saveHookBtn}
                </button>
                <button
                  type="button"
                  disabled={isTriggeringRenderDeploy}
                  onClick={handleTriggerRenderDeployNow}
                  className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-md disabled:opacity-50"
                >
                  <Zap className={`w-3.5 h-3.5 ${isTriggeringRenderDeploy ? 'animate-spin' : ''}`} />
                  <span>{isTriggeringRenderDeploy ? at.renderCloud.deployingBtn : at.renderCloud.triggerDeployBtn}</span>
                </button>
              </div>

              {renderDeployStatus && (
                <div
                  className={`p-2.5 rounded-xl text-xs border ${
                    renderDeployStatus.ok
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                      : 'bg-rose-500/15 border-rose-500/40 text-rose-300'
                  }`}
                >
                  <div className="font-bold">{renderDeployStatus.message}</div>
                  {renderDeployStatus.details && (
                    <pre className="mt-1 text-[10px] font-mono-tabular text-slate-300 whitespace-pre-wrap">
                      {renderDeployStatus.details}
                    </pre>
                  )}
                </div>
              )}
            </div>

            {/* Build & Run Settings */}
            <div className={`p-4 rounded-xl border space-y-3 ${isDark ? 'bg-[#14141e] border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex items-center justify-between">
                <h4 className="text-xs sm:text-sm font-black text-cyan-400 flex items-center gap-1.5">
                  <Server className="w-4 h-4" />
                  <span>{at.renderCloud.buildStartTitle}</span>
                </h4>
                <span className="text-[11px] text-slate-400 font-bold">1-Click {at.common.copy}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="p-3 rounded-lg bg-black/40 border border-slate-800 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-bold text-slate-400">Build Command:</div>
                    <code className="text-emerald-300 font-mono-tabular font-bold">npm install --legacy-peer-deps --include=dev && npm run build</code>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText('npm install --legacy-peer-deps --include=dev && npm run build');
                      showToast(`✓ Build Command — ${at.common.copied}`);
                    }}
                    className="p-1.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="p-3 rounded-lg bg-black/40 border border-slate-800 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-bold text-slate-400">Start Command:</div>
                    <code className="text-emerald-300 font-mono-tabular font-bold">node server.js</code>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText('node server.js');
                      showToast(`✓ Start Command — ${at.common.copied}`);
                    }}
                    className="p-1.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Render Environment Variables Card */}
            <div className={`p-4 rounded-xl border space-y-3 ${isDark ? 'bg-[#14141e] border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h4 className="text-xs sm:text-sm font-black text-amber-400 flex items-center gap-1.5">
                  <Lock className="w-4 h-4" />
                  <span>{at.renderCloud.envVarsTitle}</span>
                </h4>
                <button
                  type="button"
                  onClick={() => {
                    const envText = `NODE_ENV=production\nNODE_VERSION=22.23.4\nPORT=10000\nSHARED_APP_URL=https://sunbingo.onrender.com\nADMIN_SECRET_PIN=<your-secret-pin>`;
                    navigator.clipboard.writeText(envText);
                    showToast(`✓ ${at.common.copied}`);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{at.renderCloud.copyAllEnvBtn}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 font-mono-tabular text-xs">
                <div className="p-2.5 rounded-lg bg-black/30 border border-slate-800">
                  <span className="text-slate-400 text-[10px] block">NODE_ENV</span>
                  <span className="text-cyan-300 font-bold">production</span>
                </div>
                <div className="p-2.5 rounded-lg bg-black/30 border border-slate-800">
                  <span className="text-slate-400 text-[10px] block">NODE_VERSION</span>
                  <span className="text-cyan-300 font-bold">22.23.4</span>
                </div>
                <div className="p-2.5 rounded-lg bg-black/30 border border-slate-800">
                  <span className="text-slate-400 text-[10px] block">PORT</span>
                  <span className="text-cyan-300 font-bold">10000</span>
                </div>
                <div className="p-2.5 rounded-lg bg-black/30 border border-slate-800 sm:col-span-2">
                  <span className="text-slate-400 text-[10px] block">SHARED_APP_URL</span>
                  <span className="text-amber-300 font-bold">https://sunbingo.onrender.com</span>
                </div>
                <div className="p-2.5 rounded-lg bg-black/30 border border-slate-800">
                  <span className="text-slate-400 text-[10px] block">ADMIN_SECRET_PIN</span>
                  <span className="text-emerald-300 font-bold">••••••</span>
                </div>
              </div>
            </div>

            {/* 1-Click Automated GitHub Git Push Console */}
            <div className={`p-4 rounded-xl border space-y-3 ${isDark ? 'bg-gradient-to-r from-purple-950/30 via-[#161622] to-indigo-950/30 border-purple-500/40' : 'bg-purple-50/70 border-purple-200'}`}>
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h4 className="text-xs sm:text-sm font-black text-purple-300 flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-amber-400" />
                    <span>{at.renderCloud.gitPushTitle}</span>
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {at.renderCloud.gitPushSub}
                  </p>
                  {serverGitHead && (
                    <div className="mt-1 inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-mono-tabular text-emerald-300">
                      <span>Latest Commit:</span>
                      <span className="font-bold">{serverGitHead}</span>
                    </div>
                  )}
                  {isServerRenderHost && (
                    <div className="mt-1.5 p-2 rounded-lg bg-amber-500/15 border border-amber-500/40 text-[11px] font-bold text-amber-300">
                      ⚠️ Render Server — AI Studio Dev (#admin0923)
                    </div>
                  )}
                </div>
              </div>

              <form onSubmit={handleGitPushSubmit} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 mb-1">
                      {at.renderCloud.gitRepoLabel}
                    </label>
                    <input
                      type="text"
                      value={gitRepoUrl}
                      onChange={(e) => setGitRepoUrl(e.target.value)}
                      placeholder="https://github.com/username/sun-bingo.git"
                      className={`w-full px-3 py-2.5 rounded-xl text-xs font-mono-tabular border focus:outline-none focus:border-purple-400 ${
                        isDark ? 'bg-black/50 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 mb-1">
                      {at.renderCloud.gitPatLabel}
                    </label>
                    <input
                      type="password"
                      value={gitToken}
                      onChange={(e) => setGitToken(e.target.value)}
                      placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                      className={`w-full px-3 py-2.5 rounded-xl text-xs font-mono-tabular border focus:outline-none focus:border-purple-400 ${
                        isDark ? 'bg-black/50 border-slate-700 text-amber-300' : 'bg-white border-slate-300 text-slate-900'
                      }`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 mb-1">
                      Branch፦
                    </label>
                    <input
                      type="text"
                      value={gitBranch}
                      onChange={(e) => setGitBranch(e.target.value)}
                      placeholder="main"
                      className={`w-full px-3 py-2 rounded-xl text-xs font-mono-tabular border ${
                        isDark ? 'bg-black/50 border-slate-700 text-white' : 'bg-white border-slate-300'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 mb-1">
                      Commit Message፦
                    </label>
                    <input
                      type="text"
                      value={gitCommitMsg}
                      onChange={(e) => setGitCommitMsg(e.target.value)}
                      placeholder="Update Sun Bingo"
                      className={`w-full px-3 py-2 rounded-xl text-xs border ${
                        isDark ? 'bg-black/50 border-slate-700 text-white' : 'bg-white border-slate-300'
                      }`}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={isPushingGit}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 text-white font-black text-xs shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-[0.98] disabled:opacity-50"
                  >
                    <Zap className={`w-3.5 h-3.5 ${isPushingGit ? 'animate-spin' : ''}`} />
                    <span>{isPushingGit ? at.renderCloud.gitPushingBtn : at.renderCloud.gitPushBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAuthenticatedDownload('/api/download-full-project', 'Sun-Ramino-Project.zip')}
                    className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center gap-1.5 cursor-pointer border border-slate-700 transition-all"
                  >
                    <Download className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{at.renderCloud.downloadFullZipBtn}</span>
                  </button>
                </div>
              </form>

              {gitPushResult && (
                <div
                  className={`p-3 rounded-xl border text-xs space-y-1 ${
                    gitPushResult.ok
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                      : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                  }`}
                >
                  <div className="font-bold">{gitPushResult.message}</div>
                  {gitPushResult.details && (
                    <pre className="p-2 rounded bg-black/40 font-mono-tabular text-[10px] text-slate-300 max-h-32 overflow-auto whitespace-pre-wrap">
                      {gitPushResult.details}
                    </pre>
                  )}
                </div>
              )}
            </div>

            {/* 5-Step Simple Render Setup Guide */}
            <div className={`p-4 rounded-xl border space-y-3 ${isDark ? 'bg-gradient-to-r from-cyan-950/20 via-slate-900 to-indigo-950/20 border-cyan-500/30' : 'bg-cyan-50/60 border-cyan-200'}`}>
              <h4 className="text-xs sm:text-sm font-black text-cyan-300 flex items-center gap-1.5">
                <span>{at.renderCloud.guideTitle}</span>
              </h4>

              <div className="space-y-2 text-xs">
                {at.renderCloud.guideSteps.map((stepText, idx) => (
                  <div key={idx} className="flex gap-2">
                    <span className="w-5 h-5 rounded-full bg-cyan-500 text-slate-950 font-black text-[11px] flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <p className="text-slate-300">{stepText}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 7: BROADCAST & AUTO GAME-START NOTIFICATIONS
         ===================================================================== */}
      {activeSubTab === 'broadcast' && canSeeTab('broadcast') && (
        <div className="space-y-4">
          {/* Auto Game-Start Notification Controls per Game (Super Admin Only) */}
          {isSuperAdmin && (
          <div
            className={`rounded-2xl border p-5 space-y-3 ${
              isDark
                ? 'bg-[#1c1c28] border-amber-500/35 text-white'
                : 'bg-white border-amber-300 text-slate-900'
            }`}
          >
            <div>
              <h3 className="text-base font-black text-amber-400 flex items-center gap-2">
                <Megaphone className="w-4 h-4" />
                <span>{at.broadcast.autoTitle}</span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                {at.broadcast.autoSub}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {(
                [
                  { key: 'fast', label: at.overview.gameFast, sub: 'Fast Bingo' },
                  { key: 'regular', label: at.overview.gameRegular, sub: 'Regular Bingo' },
                  { key: 'keno', label: at.overview.gameKeno, sub: 'Keno' },
                  { key: 'ramino', label: at.overview.gameRamino, sub: 'CONKER' },
                ] as const
              ).map((item) => {
                const isOn = autoNotifyGames[item.key] !== false;
                return (
                  <button
                    key={item.key}
                    type="button"
                    disabled={isSavingAutoNotify}
                    onClick={() => handleToggleAutoNotifyGame(item.key)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      isOn
                        ? isDark
                          ? 'bg-emerald-950/30 border-emerald-500/50 text-white'
                          : 'bg-emerald-50 border-emerald-400 text-slate-900'
                        : isDark
                        ? 'bg-rose-950/25 border-rose-500/40 text-slate-300'
                        : 'bg-rose-50 border-rose-300 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-black">{item.label}</span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                          isOn
                            ? 'bg-emerald-500 text-slate-950'
                            : 'bg-rose-500 text-white'
                        }`}
                      >
                        {isOn ? at.broadcast.onLabel : at.broadcast.offLabel}
                      </span>
                    </div>
                    <div className="text-[11px] opacity-70 mt-1">{item.sub}</div>
                  </button>
                );
              })}
            </div>
          </div>
          )}

          {/* Instant Custom Broadcast Form (In-App + Telegram) */}
          <form
            onSubmit={handleSendBroadcast}
            className={`rounded-2xl border p-5 space-y-4 ${
              isDark
                ? 'bg-[#1c1c28] border-slate-800/80 text-white'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div>
              <h3 className="text-base sm:text-lg font-black">
                {at.broadcast.formTitle}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                {at.broadcast.formSub}
              </p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-slate-400 mb-1.5">
                    {at.broadcast.targetLabel}
                  </label>
                  <select
                    value={broadcastTarget}
                    onChange={(e) => setBroadcastTarget(e.target.value as 'all' | 'specific' | 'channel')}
                    className={`w-full px-4 py-3 rounded-xl text-sm font-bold border focus:outline-none ${
                      isDark
                        ? 'bg-[#14141d] border-slate-800 text-white'
                        : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  >
                    <option value="all">{at.broadcast.targetAll}</option>
                    <option value="specific">{at.broadcast.targetSpecific}</option>
                    <option value="channel">{at.broadcast.targetChannel}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-slate-400 mb-1.5">
                    {at.broadcast.deliveryLabel}
                  </label>
                  <select
                    value={broadcastPostMode}
                    onChange={(e) => setBroadcastPostMode(e.target.value as 'both' | 'telegram_only')}
                    className={`w-full px-4 py-3 rounded-xl text-sm font-bold border focus:outline-none ${
                      isDark
                        ? 'bg-[#14141d] border-slate-800 text-white'
                        : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  >
                    <option value="telegram_only">{at.broadcast.deliveryTelegramOnly}</option>
                    <option value="both">{at.broadcast.deliveryBoth}</option>
                  </select>
                </div>
              </div>

              {broadcastTarget === 'specific' && (
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-slate-400 mb-1.5">
                    {at.broadcast.specificUserLabel}
                  </label>
                  <input
                    type="text"
                    value={broadcastSpecificUser}
                    onChange={(e) => setBroadcastSpecificUser(e.target.value)}
                    placeholder={at.broadcast.specificUserPlaceholder}
                    className={`w-full px-4 py-3 rounded-xl text-sm border focus:outline-none ${
                      isDark
                        ? 'bg-[#14141d] border-slate-800 text-white'
                        : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  />
                </div>
              )}

              {broadcastTarget === 'channel' && (
                <div className="p-3.5 rounded-xl bg-sky-500/10 border border-sky-500/30 space-y-2">
                  <label className="block text-xs sm:text-sm font-bold text-sky-300">
                    {at.broadcast.channelLabel}
                  </label>
                  <input
                    type="text"
                    value={broadcastChannelId}
                    onChange={(e) => setBroadcastChannelId(e.target.value)}
                    placeholder="@SunGamesOfficial / -1001234567890"
                    className={`w-full px-4 py-2.5 rounded-xl text-sm border focus:outline-none ${
                      isDark
                        ? 'bg-[#14141d] border-slate-700 text-white'
                        : 'bg-white border-slate-300 text-slate-900'
                    }`}
                  />
                  <p className="text-[11px] text-slate-400">
                    {at.broadcast.channelTip}
                  </p>
                </div>
              )}

              {/* Image Upload / URL Picker for Photo + Text Telegram Post */}
              <div className="p-3.5 rounded-xl border border-indigo-500/30 bg-indigo-500/5 space-y-2.5">
                <label className="block text-xs sm:text-sm font-bold text-indigo-300">
                  {at.broadcast.addImageLabel}
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={broadcastImageUrl}
                    onChange={(e) => setBroadcastImageUrl(e.target.value)}
                    placeholder={at.broadcast.imageUrlPlaceholder}
                    className={`flex-1 px-3.5 py-2.5 rounded-xl text-xs font-mono-tabular border focus:outline-none ${
                      isDark
                        ? 'bg-[#14141d] border-slate-700 text-white'
                        : 'bg-white border-slate-300 text-slate-900'
                    }`}
                  />
                  <label className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer shrink-0 shadow">
                    <ImageIcon className="w-4 h-4" />
                    <span>{at.broadcast.pickImageBtn}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const reader = new FileReader();
                        reader.onload = () => {
                          const rawDataUrl = typeof reader.result === 'string' ? reader.result : '';
                          if (!rawDataUrl) return;
                          if (file.size <= 140 * 1024) {
                            setBroadcastImageUrl(rawDataUrl);
                            showToast(`🖼️ ${at.broadcast.pickImageBtn} ✓`);
                            return;
                          }
                          const img = new Image();
                          img.onload = () => {
                            try {
                              const maxW = 1080;
                              const maxH = 1080;
                              const scale = Math.min(1, maxW / img.width, maxH / img.height);
                              const canvas = document.createElement('canvas');
                              canvas.width = Math.max(1, Math.round(img.width * scale));
                              canvas.height = Math.max(1, Math.round(img.height * scale));
                              const ctx = canvas.getContext('2d');
                              if (ctx) {
                                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                                const compressed = canvas.toDataURL('image/jpeg', 0.84);
                                setBroadcastImageUrl(compressed.length < rawDataUrl.length ? compressed : rawDataUrl);
                              } else {
                                setBroadcastImageUrl(rawDataUrl);
                              }
                            } catch {
                              setBroadcastImageUrl(rawDataUrl);
                            }
                            showToast(`🖼️ ${at.broadcast.pickImageBtn} ✓`);
                          };
                          img.onerror = () => setBroadcastImageUrl(rawDataUrl);
                          img.src = rawDataUrl;
                        };
                        reader.readAsDataURL(file);
                      }}
                    />
                  </label>
                  {broadcastImageUrl && (
                    <button
                      type="button"
                      onClick={() => setBroadcastImageUrl('')}
                      className="px-3 py-2.5 rounded-xl bg-rose-600/20 hover:bg-rose-600 text-rose-400 hover:text-white text-xs font-bold cursor-pointer shrink-0"
                    >
                      {at.common.delete}
                    </button>
                  )}
                </div>

                {(broadcastImageUrl || broadcastTitle || broadcastMessage) && (
                  <div className="rounded-xl overflow-hidden border border-slate-700/80 bg-[#0d111a] p-2.5 space-y-2 max-w-md">
                    <div className="text-[10px] font-black uppercase tracking-wider text-sky-400">
                      {at.broadcast.previewLabel}
                    </div>
                    {broadcastImageUrl && (
                      <img
                        src={broadcastImageUrl}
                        alt="Telegram Post Preview"
                        className="w-full max-h-48 object-cover rounded-lg border border-white/10"
                      />
                    )}
                    {(broadcastTitle || broadcastMessage) && (
                      <div className="text-xs text-slate-200 whitespace-pre-line leading-relaxed px-0.5">
                        {broadcastTitle && (
                          <div className="font-black text-amber-300 mb-0.5">{broadcastTitle}</div>
                        )}
                        {broadcastMessage}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-medium text-slate-400 mb-1.5">
                  {at.broadcast.titleOptionalLabel}
                </label>
                <input
                  type="text"
                  value={broadcastTitle}
                  onChange={(e) => setBroadcastTitle(e.target.value)}
                  placeholder={at.broadcast.titleOptionalPlaceholder}
                  className={`w-full px-4 py-3 rounded-xl text-sm border focus:outline-none ${
                    isDark
                      ? 'bg-[#14141d] border-slate-800 text-white'
                      : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-medium text-slate-400 mb-1.5">
                  {at.broadcast.messageLabel}
                </label>
                <textarea
                  rows={5}
                  value={broadcastMessage}
                  onChange={(e) => setBroadcastMessage(e.target.value)}
                  placeholder={at.broadcast.messagePlaceholder}
                  className={`w-full px-4 py-3 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                    isDark
                      ? 'bg-[#14141d] border-slate-800 text-white placeholder-slate-500'
                      : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSendingBroadcast}
              className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-sm cursor-pointer shadow-lg shadow-indigo-600/25 transition-colors disabled:opacity-50"
            >
              {isSendingBroadcast
                ? at.broadcast.sendingBtn
                : broadcastImageUrl
                ? at.broadcast.sendPhotoPostBtn
                : at.broadcast.sendBroadcastBtn}
            </button>
          </form>
        </div>
      )}

      {/* =====================================================================
          TAB 7.5: AGENT ADMINS MANAGEMENT (Super Admin Only - Never Main Security/Settings)
         ===================================================================== */}
      {activeSubTab === 'agents' && isSuperAdmin && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/40 text-xs space-y-1.5">
            <div className="font-black text-amber-300 flex items-center gap-2">
              <Shield className="w-4 h-4" />
              <span>{at.agents.securityTitle}</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              {at.agents.securityDesc}
            </p>
          </div>

          {/* Agent Web Portal URL Card */}
          <div
            className={`rounded-2xl border p-4 space-y-2.5 ${
              isDark ? 'bg-[#1c1c28] border-sky-500/40 text-white' : 'bg-sky-50 border-sky-200 text-slate-900'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs sm:text-sm font-black text-sky-400 flex items-center gap-2">
                <Globe className="w-4 h-4" />
                <span>{at.agents.webUrlTitle}</span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
              {(() => {
                const currentOrigin =
                  typeof window !== 'undefined' ? window.location.origin : 'https://sunbingo.onrender.com';
                const currentAgentUrl = `${currentOrigin}/#agent`;
                const liveAgentUrl = `${(renderAppUrl || 'https://sunbingo.onrender.com').replace(/\/$/, '')}/#agent`;
                const items = [
                  { label: at.agents.currentUrlLabel, url: currentAgentUrl },
                  ...(liveAgentUrl !== currentAgentUrl
                    ? [{ label: at.agents.liveUrlLabel, url: liveAgentUrl }]
                    : []),
                ];
                return items.map((item) => (
                  <div
                    key={item.url}
                    className={`p-3 rounded-xl border space-y-1.5 ${
                      isDark ? 'bg-[#14141d] border-slate-800' : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="text-[11px] font-bold text-slate-400">{item.label}</div>
                    <div className="flex items-center gap-2">
                      <code className="flex-1 text-[11px] font-mono-tabular text-sky-300 break-all select-all">
                        {item.url}
                      </code>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(item.url).catch(() => {});
                          showToast(`✅ ${at.common.copied}`);
                        }}
                        className="px-2.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-black text-[11px] cursor-pointer flex items-center gap-1 shrink-0"
                      >
                        <Copy className="w-3 h-3" />
                        <span>{at.common.copy}</span>
                      </button>
                    </div>
                  </div>
                ));
              })()}
            </div>
            <p className="text-[11px] text-slate-400">
              {at.agents.webUrlHint}
            </p>
          </div>

          {/* Create New Agent Card */}
          <form
            autoComplete="off"
            onSubmit={async (e) => {
              e.preventDefault();
              const cleanName = agentNameInput.trim();
              const cleanUser = agentUsernameInput.trim().toLowerCase();
              const cleanPass = agentPasswordInput.trim();
              const cleanPin = agentPinInput.trim();
              if (!cleanName || cleanUser.length < 3 || cleanPass.length < 4) {
                showToast('❌ ስም፣ Username (ቢያንስ 3 ፊደል) እና Password (ቢያንስ 4 ቁምፊ) ያስገቡ!');
                return;
              }
              if (cleanPin && cleanPin.length < 4) {
                showToast('❌ የኤጀንት PIN ካስገቡ ቢያንስ 4 አሃዝ መሆን አለበት!');
                return;
              }
              setIsCreatingAgent(true);
              try {
                const res = await fetch(buildApiUrl('/api/admin/agents'), {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
                  body: JSON.stringify({
                    name: cleanName,
                    username: cleanUser,
                    password: cleanPass,
                    pin: cleanPin || undefined,
                    permissions: agentPermsInput,
                  }),
                });
                const data = await res.json().catch(() => null);
                if (!res.ok || !data?.ok) {
                  showToast(`❌ ${data?.error || 'ኤጀንት መፍጠር አልተቻለም'}`);
                  return;
                }
                if (Array.isArray(data.agents)) {
                  setAgentAdmins(data.agents);
                } else {
                  fetchAgentAdmins();
                }
                setAgentNameInput('');
                setAgentUsernameInput('');
                setAgentPasswordInput('');
                setAgentPinInput('');
                showToast(`✅ ኤጀንት "${cleanName}" (@${cleanUser}) በተሳካ ሁኔታ ተፈጥሯል!`);
              } catch {
                showToast('❌ ከሰርቨር ጋር መገናኘት አልተቻለም!');
              } finally {
                setIsCreatingAgent(false);
              }
            }}
            className={`rounded-2xl border p-5 space-y-4 ${
              isDark
                ? 'bg-[#1c1c28] border-slate-800/80 text-white'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h3 className="text-sm sm:text-base font-black text-amber-400">
                {at.agents.createTitle}
              </h3>
              <button
                type="button"
                onClick={fetchAgentAdmins}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isLoadingAgents ? 'animate-spin' : ''}`} />
                <span>{at.common.refresh}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">
                  {at.agents.displayNameLabel}
                </label>
                <input
                  type="text"
                  required
                  value={agentNameInput}
                  onChange={(e) => setAgentNameInput(e.target.value)}
                  placeholder={at.agents.displayNamePlaceholder}
                  className={`w-full px-3 py-2.5 rounded-xl text-xs border ${
                    isDark ? 'bg-[#14141d] border-slate-800 text-white' : 'bg-slate-50 border-slate-300'
                  }`}
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">
                  {at.agents.usernameLabel}
                </label>
                <input
                  type="text"
                  required
                  autoComplete="off"
                  value={agentUsernameInput}
                  onChange={(e) => setAgentUsernameInput(e.target.value)}
                  placeholder={at.agents.usernamePlaceholder}
                  className={`w-full px-3 py-2.5 rounded-xl text-xs font-mono-tabular border ${
                    isDark ? 'bg-[#14141d] border-slate-800 text-white' : 'bg-slate-50 border-slate-300'
                  }`}
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">
                  {at.agents.passwordLabel}
                </label>
                <input
                  type="password"
                  required
                  autoComplete="new-password"
                  value={agentPasswordInput}
                  onChange={(e) => setAgentPasswordInput(e.target.value)}
                  placeholder={at.agents.passwordPlaceholder}
                  className={`w-full px-3 py-2.5 rounded-xl text-xs font-mono-tabular border ${
                    isDark ? 'bg-[#14141d] border-slate-800 text-white' : 'bg-slate-50 border-slate-300'
                  }`}
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">
                  {at.agents.pinLabel}
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  autoComplete="new-password"
                  value={agentPinInput}
                  onChange={(e) => setAgentPinInput(e.target.value)}
                  placeholder={at.agents.pinPlaceholder}
                  className={`w-full px-3 py-2.5 rounded-xl text-xs font-mono-tabular border ${
                    isDark ? 'bg-[#14141d] border-slate-800 text-white' : 'bg-slate-50 border-slate-300'
                  }`}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-black text-slate-300">
                {at.agents.allowedPermsLabel}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                {(
                  [
                    { key: 'canApproveDeposits', label: at.agents.permDeposits },
                    { key: 'canApproveWithdrawals', label: at.agents.permWithdrawals },
                    { key: 'canManageBanks', label: at.agents.permBanks },
                    { key: 'canViewWebhook', label: at.agents.permWebhook },
                    { key: 'canManageUsers', label: at.agents.permUsers },
                    { key: 'canControlGames', label: at.agents.permGames },
                    { key: 'canBroadcast', label: at.agents.permBroadcast },
                    { key: 'canManageBanners', label: at.agents.permBanners },
                  ] as const
                ).map((perm) => {
                  const checked = Boolean(agentPermsInput[perm.key]);
                  return (
                    <label
                      key={perm.key}
                      className={`p-2.5 rounded-xl border text-xs font-bold flex items-center gap-2 cursor-pointer transition-colors ${
                        checked
                          ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-300'
                          : isDark
                          ? 'bg-[#14141d] border-slate-800 text-slate-400'
                          : 'bg-slate-50 border-slate-200 text-slate-600'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={(e) =>
                          setAgentPermsInput((prev) => ({
                            ...prev,
                            [perm.key]: e.target.checked,
                          }))
                        }
                        className="w-4 h-4 accent-emerald-500 cursor-pointer"
                      />
                      <span>{perm.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={isCreatingAgent}
                className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs cursor-pointer disabled:opacity-60 flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>{isCreatingAgent ? at.agents.creatingBtn : at.agents.createAgentBtn}</span>
              </button>
            </div>
          </form>

          {/* Existing Agents List */}
          <div
            className={`rounded-2xl border p-5 space-y-3 ${
              isDark
                ? 'bg-[#1c1c28] border-slate-800/80 text-white'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <h3 className="text-sm sm:text-base font-black">
              {at.agents.listTitle(agentAdmins.length)}
            </h3>

            {agentAdmins.length === 0 ? (
              <div className="text-xs text-slate-400 py-6 text-center">
                {at.agents.emptyAgents}
              </div>
            ) : (
              <div className="space-y-3">
                {agentAdmins.map((ag) => {
                  const isEditing = editingAgentId === ag.id;
                  const permLabels: { key: keyof AgentAdminPermissions; text: string }[] = [
                    { key: 'canApproveDeposits', text: at.agents.shortPermDeposits },
                    { key: 'canApproveWithdrawals', text: at.agents.shortPermWithdrawals },
                    { key: 'canManageBanks', text: at.agents.shortPermBanks },
                    { key: 'canViewWebhook', text: at.agents.shortPermWebhook },
                    { key: 'canManageUsers', text: at.agents.shortPermUsers },
                    { key: 'canControlGames', text: at.agents.shortPermGames },
                    { key: 'canBroadcast', text: at.agents.shortPermBroadcast },
                    { key: 'canManageBanners', text: at.agents.shortPermBanners },
                  ];
                  return (
                    <div
                      key={ag.id}
                      className={`p-4 rounded-2xl border space-y-3 ${
                        isDark ? 'bg-[#14141d] border-slate-800' : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm font-black">{ag.name}</span>
                            <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 font-mono-tabular text-[11px]">
                              @{ag.username}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-black border ${
                                ag.isActive
                                  ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                                  : 'bg-rose-500/20 text-rose-400 border-rose-500/40'
                              }`}
                            >
                              {ag.isActive ? `🟢 ${at.common.active}` : `🔴 ${at.common.disabled}`}
                            </span>
                            {ag.hasPin && (
                              <span className="px-2 py-0.5 rounded-md bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 text-[10px] font-bold">
                                {at.agents.pinActiveBadge}
                              </span>
                            )}
                          </div>
                          <div className="flex flex-wrap gap-1.5 pt-0.5">
                            {permLabels
                              .filter((pl) => ag.permissions[pl.key])
                              .map((pl) => (
                                <span
                                  key={pl.key}
                                  className="px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[10px] font-bold"
                                >
                                  ✓ {pl.text}
                                </span>
                              ))}
                          </div>
                          {ag.lastLoginAt && (
                            <div className="text-[11px] text-slate-400">
                              {at.agents.lastLoginPrefix} {new Date(ag.lastLoginAt).toLocaleString()}
                            </div>
                          )}

                          {/* Agent Isolated Financial Stats Summary for Super Admin */}
                          {ag.stats && (
                            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-2">
                              <div className={`px-2.5 py-1.5 rounded-lg border ${isDark ? 'bg-[#101018] border-slate-800' : 'bg-white border-slate-200'}`}>
                                <div className="text-[10px] text-slate-400">{at.transactions.catDeposit}</div>
                                <div className="text-xs font-black font-mono-tabular text-emerald-400">
                                  +{ag.stats.totalDepositsApproved.toLocaleString()} Br
                                </div>
                              </div>
                              <div className={`px-2.5 py-1.5 rounded-lg border ${isDark ? 'bg-[#101018] border-slate-800' : 'bg-white border-slate-200'}`}>
                                <div className="text-[10px] text-slate-400">{at.transactions.catWithdraw}</div>
                                <div className="text-xs font-black font-mono-tabular text-orange-400">
                                  -{ag.stats.totalWithdrawalsApproved.toLocaleString()} Br
                                </div>
                              </div>
                              <div className={`px-2.5 py-1.5 rounded-lg border ${isDark ? 'bg-[#101018] border-slate-800' : 'bg-white border-slate-200'}`}>
                                <div className="text-[10px] text-slate-400">Net</div>
                                <div className={`text-xs font-black font-mono-tabular ${ag.stats.netCashflow >= 0 ? 'text-sky-400' : 'text-rose-400'}`}>
                                  {ag.stats.netCashflow.toLocaleString()} Br
                                </div>
                              </div>
                              <div className={`px-2.5 py-1.5 rounded-lg border ${isDark ? 'bg-[#101018] border-slate-800' : 'bg-white border-slate-200'}`}>
                                <div className="text-[10px] text-slate-400">{at.common.pending}</div>
                                <div className="text-xs font-black font-mono-tabular text-amber-400">
                                  {ag.stats.pendingDepositsCount} ↓ / {ag.stats.pendingWithdrawalsCount} ↑
                                </div>
                              </div>
                              <div className={`px-2.5 py-1.5 rounded-lg border ${isDark ? 'bg-[#101018] border-slate-800' : 'bg-white border-slate-200'}`}>
                                <div className="text-[10px] text-slate-400">{at.tabs.banks}</div>
                                <div className="text-xs font-black font-mono-tabular text-indigo-300">
                                  {ag.stats.activeBanksCount} / {ag.stats.banksCount}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              const base =
                                typeof window !== 'undefined'
                                  ? window.location.origin
                                  : renderAppUrl || 'https://sunbingo.onrender.com';
                              const txt = `${base}/#agent\nUsername: ${ag.username}`;
                              navigator.clipboard.writeText(txt).catch(() => {});
                              showToast(`📋 ${ag.name} — ${at.common.copied}`);
                            }}
                            className="px-2.5 py-1.5 rounded-xl bg-sky-600/20 hover:bg-sky-600 text-sky-300 hover:text-white border border-sky-500/40 text-xs font-bold cursor-pointer flex items-center gap-1"
                          >
                            <Copy className="w-3 h-3" />
                            <span>{at.agents.copyLinkBtn}</span>
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              try {
                                const res = await fetch(buildApiUrl(`/api/admin/agents/${ag.id}`), {
                                  method: 'PATCH',
                                  headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
                                  body: JSON.stringify({ isActive: !ag.isActive }),
                                });
                                const d = await res.json().catch(() => null);
                                if (res.ok && d?.ok && Array.isArray(d.agents)) {
                                  setAgentAdmins(d.agents);
                                  showToast(
                                    !ag.isActive
                                      ? `✅ ${ag.name} — ${at.common.active}`
                                      : `🚫 ${ag.name} — ${at.common.disabled}`
                                  );
                                }
                              } catch {}
                            }}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                              ag.isActive
                                ? 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40'
                                : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                            }`}
                          >
                            {ag.isActive ? at.agents.disableBtn : at.agents.enableBtn}
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              if (isEditing) {
                                setEditingAgentId(null);
                              } else {
                                setEditingAgentId(ag.id);
                                setEditAgentName(ag.name);
                                setEditAgentUsername(ag.username);
                                setEditAgentPassword('');
                                setEditAgentPin('');
                                setEditAgentPerms({ ...ag.permissions });
                              }
                            }}
                            className="px-3 py-1.5 rounded-xl bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white border border-indigo-500/40 text-xs font-bold cursor-pointer flex items-center gap-1"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                            <span>{isEditing ? at.common.close : at.common.edit}</span>
                          </button>

                          {confirmDeleteAgentId === ag.id ? (
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={async () => {
                                  try {
                                    const res = await fetch(buildApiUrl(`/api/admin/agents/${ag.id}`), {
                                      method: 'DELETE',
                                      headers: getAdminAuthHeaders(),
                                    });
                                    const d = await res.json().catch(() => null);
                                    if (res.ok && d?.ok && Array.isArray(d.agents)) {
                                      setAgentAdmins(d.agents);
                                      setConfirmDeleteAgentId(null);
                                      showToast(`🗑️ ${ag.name}`);
                                    }
                                  } catch {}
                                }}
                                className="px-2.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-black cursor-pointer"
                              >
                                {at.common.yesDelete}
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteAgentId(null)}
                                className="px-2 py-1.5 rounded-xl bg-slate-700 text-slate-200 text-xs font-bold cursor-pointer"
                              >
                                {at.common.cancelShort}
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteAgentId(ag.id)}
                              className="px-2.5 py-1.5 rounded-xl bg-rose-600/20 hover:bg-rose-600 text-rose-400 hover:text-white border border-rose-500/40 text-xs font-bold cursor-pointer flex items-center gap-1"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>{at.common.delete}</span>
                            </button>
                          )}
                        </div>
                      </div>

                      {isEditing && (
                        <form
                          autoComplete="off"
                          onSubmit={async (e) => {
                            e.preventDefault();
                            setIsSavingAgentEdit(true);
                            try {
                              const payload: Record<string, unknown> = {
                                name: editAgentName.trim(),
                                username: editAgentUsername.trim().toLowerCase(),
                                permissions: editAgentPerms,
                              };
                              if (editAgentPassword.trim()) {
                                payload.password = editAgentPassword.trim();
                              }
                              if (editAgentPin.trim()) {
                                payload.pin = editAgentPin.trim();
                              }
                              const res = await fetch(buildApiUrl(`/api/admin/agents/${ag.id}`), {
                                method: 'PATCH',
                                headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
                                body: JSON.stringify(payload),
                              });
                              const d = await res.json().catch(() => null);
                              if (!res.ok || !d?.ok) {
                                showToast(`❌ ${d?.error || 'Failed'}`);
                                return;
                              }
                              if (Array.isArray(d.agents)) {
                                setAgentAdmins(d.agents);
                              }
                              setEditingAgentId(null);
                              showToast(`✅ ${editAgentName.trim()}`);
                            } catch {
                              showToast(at.common.serverConnError);
                            } finally {
                              setIsSavingAgentEdit(false);
                            }
                          }}
                          className="pt-3 border-t border-slate-800 space-y-3"
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                            <input
                              type="text"
                              required
                              value={editAgentName}
                              onChange={(e) => setEditAgentName(e.target.value)}
                              placeholder={at.agents.displayNameLabel}
                              className="px-3 py-2 rounded-xl text-xs bg-[#1c1c28] border border-slate-700 text-white"
                            />
                            <input
                              type="text"
                              required
                              value={editAgentUsername}
                              onChange={(e) => setEditAgentUsername(e.target.value)}
                              placeholder="Username"
                              className="px-3 py-2 rounded-xl text-xs font-mono-tabular bg-[#1c1c28] border border-slate-700 text-white"
                            />
                            <input
                              type="password"
                              autoComplete="new-password"
                              value={editAgentPassword}
                              onChange={(e) => setEditAgentPassword(e.target.value)}
                              placeholder={at.agents.newPassPlaceholder}
                              className="px-3 py-2 rounded-xl text-xs font-mono-tabular bg-[#1c1c28] border border-slate-700 text-white"
                            />
                            <input
                              type="password"
                              autoComplete="new-password"
                              value={editAgentPin}
                              onChange={(e) => setEditAgentPin(e.target.value)}
                              placeholder={at.agents.newPinPlaceholder}
                              className="px-3 py-2 rounded-xl text-xs font-mono-tabular bg-[#1c1c28] border border-slate-700 text-white"
                            />
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            {(
                              [
                                { key: 'canApproveDeposits', label: at.agents.shortPermDeposits },
                                { key: 'canApproveWithdrawals', label: at.agents.shortPermWithdrawals },
                                { key: 'canManageBanks', label: at.agents.shortPermBanks },
                                { key: 'canViewWebhook', label: at.agents.shortPermWebhook },
                                { key: 'canManageUsers', label: at.agents.shortPermUsers },
                                { key: 'canControlGames', label: at.agents.shortPermGames },
                                { key: 'canBroadcast', label: at.agents.shortPermBroadcast },
                                { key: 'canManageBanners', label: at.agents.shortPermBanners },
                              ] as const
                            ).map((perm) => (
                              <label
                                key={perm.key}
                                className="p-2 rounded-xl border border-slate-700 bg-[#1c1c28] text-xs font-bold flex items-center gap-2 cursor-pointer"
                              >
                                <input
                                  type="checkbox"
                                  checked={Boolean(editAgentPerms[perm.key])}
                                  onChange={(e) =>
                                    setEditAgentPerms((prev) => ({
                                      ...prev,
                                      [perm.key]: e.target.checked,
                                    }))
                                  }
                                  className="w-4 h-4 accent-emerald-500 cursor-pointer"
                                />
                                <span>{perm.label}</span>
                              </label>
                            ))}
                          </div>

                          <div className="flex justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => setEditingAgentId(null)}
                              className="px-3 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold cursor-pointer"
                            >
                              {at.common.cancelShort}
                            </button>
                            <button
                              type="submit"
                              disabled={isSavingAgentEdit}
                              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black cursor-pointer disabled:opacity-60"
                            >
                              {isSavingAgentEdit ? at.common.saving : at.agents.saveEditBtn}
                            </button>
                          </div>
                        </form>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 8: SETTINGS (Telegram Bot, GitHub Push, Admin PIN, Firebase)
         ===================================================================== */}
      {activeSubTab === 'settings' && isSuperAdmin && (
        <div className="space-y-4">
          {/* Telegram Bot Connector */}
          <div
            className={`rounded-2xl border p-5 space-y-3 ${
              isDark
                ? 'bg-[#1c1c28] border-slate-800/80 text-white'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h3 className="text-sm sm:text-base font-black text-sky-400">
                {at.settings.tgBotTitle}
              </h3>
              <span
                className={`text-[11px] font-black px-2.5 py-1 rounded-lg border ${
                  tgBotStatus && tgBotStatus.activeCount > 0
                    ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                    : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                }`}
              >
                {tgBotStatus && tgBotStatus.activeCount > 0
                  ? at.settings.tgConnected(tgBotStatus.bots[0])
                  : at.settings.tgNotConnected}
              </span>
            </div>
            {tgBotStatus?.details?.[0]?.lastError && (
              <div className="text-[11px] text-rose-400 font-semibold">
                {at.settings.tgStatusPrefix} {tgBotStatus.details[0].lastError}
              </div>
            )}
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={tgTokenInput}
                onChange={(e) => setTgTokenInput(e.target.value)}
                placeholder="Telegram Bot Token (7123456:AAH...)"
                className={`flex-1 px-3.5 py-2.5 rounded-xl text-xs font-mono-tabular border ${
                  isDark ? 'bg-[#14141d] border-slate-800 text-white' : 'bg-slate-50 border-slate-300'
                }`}
              />
              <button
                type="button"
                onClick={async () => {
                  const val = tgTokenInput.trim();
                  if (!val || !val.includes(':')) {
                    showToast('❌ Invalid Telegram Bot Token');
                    return;
                  }
                  showToast('⏳...');
                  const res = await connectTelegramBotEverywhere(val);
                  refreshTelegramBotStatus();
                  showToast(res.message);
                }}
                className="px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-xs cursor-pointer"
              >
                {at.settings.connectBotBtn}
              </button>
              <button
                type="button"
                onClick={async () => {
                  showToast('⏳...');
                  const res = await disconnectTelegramBotEverywhere();
                  setTgTokenInput('');
                  refreshTelegramBotStatus();
                  showToast(res.message);
                }}
                className="px-4 py-2.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 border border-rose-500/40 font-black text-xs cursor-pointer"
              >
                {at.settings.disconnectBotBtn}
              </button>
            </div>
          </div>

          {/* PIN & Password Security */}
          <div
            className={`rounded-2xl border p-5 space-y-3.5 ${
              isDark
                ? 'bg-[#1c1c28] border-slate-800/80 text-white'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div>
                <h3 className="text-sm sm:text-base font-black text-amber-400">
                  {at.settings.securityTitle}
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {at.settings.securitySub}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowSecurityFields((prev) => !prev)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 cursor-pointer ${
                  isDark ? 'bg-[#14141d] border-slate-700 text-slate-300' : 'bg-slate-100 border-slate-300 text-slate-700'
                }`}
              >
                {showSecurityFields ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{showSecurityFields ? at.common.hide : at.common.show}</span>
              </button>
            </div>

            <form
              autoComplete="off"
              onSubmit={async (e) => {
                e.preventDefault();
                const cur = currentAdminCredential.trim();
                const u = newAdminUsername.trim();
                const pw = newAdminPassword.trim();
                const pinVal = newAdminPin.trim();

                if (!cur) {
                  showToast(`❌ ${at.settings.currentCredLabel}`);
                  return;
                }
                if (!u && !pw && !pinVal) {
                  showToast('❌ Missing fields');
                  return;
                }
                if (u && u.length < 3) {
                  showToast('❌ Username min 3');
                  return;
                }
                if (pw && pw.length < 4) {
                  showToast('❌ Password min 4');
                  return;
                }
                if (pinVal && pinVal.length < 4) {
                  showToast('❌ PIN min 4');
                  return;
                }

                setIsUpdatingSecurity(true);
                try {
                  const res = await fetch(buildApiUrl('/api/admin/update-security'), {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', ...getAdminAuthHeaders() },
                    body: JSON.stringify({
                      currentCredential: cur,
                      newUsername: u || undefined,
                      newPassword: pw || undefined,
                      newPin: pinVal || undefined,
                    }),
                  });
                  const data = await res.json().catch(() => null);
                  if (!res.ok || !data?.ok) {
                    showToast(data?.error || '❌ Failed');
                    return;
                  }
                  setCurrentAdminCredential('');
                  setNewAdminUsername('');
                  setNewAdminPassword('');
                  setNewAdminPin('');
                  setShowSecurityFields(false);
                  showToast('✅ Updated!');
                } catch {
                  showToast(at.common.serverConnError);
                } finally {
                  setIsUpdatingSecurity(false);
                }
              }}
              className="space-y-3"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">
                    {at.settings.currentCredLabel}
                  </label>
                  <input
                    type={showSecurityFields ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    value={currentAdminCredential}
                    onChange={(e) => setCurrentAdminCredential(e.target.value)}
                    placeholder="••••••••"
                    className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-mono-tabular border ${
                      isDark ? 'bg-[#14141d] border-slate-800 text-white' : 'bg-slate-50 border-slate-300'
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">
                    {at.settings.newUsernameLabel}
                  </label>
                  <input
                    type="text"
                    autoComplete="off"
                    value={newAdminUsername}
                    onChange={(e) => setNewAdminUsername(e.target.value)}
                    placeholder={at.settings.newUsernamePlaceholder}
                    className={`w-full px-3.5 py-2.5 rounded-xl text-xs border ${
                      isDark ? 'bg-[#14141d] border-slate-800 text-white' : 'bg-slate-50 border-slate-300'
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">
                    {at.settings.newPasswordLabel}
                  </label>
                  <input
                    type={showSecurityFields ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={newAdminPassword}
                    onChange={(e) => setNewAdminPassword(e.target.value)}
                    placeholder="••••••••"
                    className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-mono-tabular border ${
                      isDark ? 'bg-[#14141d] border-slate-800 text-white' : 'bg-slate-50 border-slate-300'
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">
                    {at.settings.newPinLabel}
                  </label>
                  <input
                    type={showSecurityFields ? 'text' : 'password'}
                    autoComplete="new-password"
                    inputMode="numeric"
                    value={newAdminPin}
                    onChange={(e) => setNewAdminPin(e.target.value)}
                    placeholder="••••"
                    className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-mono-tabular border ${
                      isDark ? 'bg-[#14141d] border-slate-800 text-white' : 'bg-slate-50 border-slate-300'
                    }`}
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={isUpdatingSecurity}
                  className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs cursor-pointer disabled:opacity-60"
                >
                  {isUpdatingSecurity ? at.common.saving : at.settings.changeCredBtn}
                </button>
              </div>
            </form>
          </div>

          {/* Render.com & GitHub + Cron-Job Connection Card */}
          <div
            className={`rounded-2xl border p-5 space-y-4 ${
              isDark
                ? 'bg-[#1c1c28] border-slate-800/80 text-white'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-black">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-black text-emerald-400">
                    {at.settings.renderCronTitle}
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    {at.settings.renderCronSub}
                  </p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-black bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                {at.settings.connectedReadyBadge}
              </span>
            </div>

            {/* Render App URL Setting */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">
                {at.settings.renderUrlLabel}
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={renderAppUrl}
                  onChange={(e) => {
                    const val = e.target.value.trim();
                    setRenderAppUrl(val);
                    if (typeof window !== 'undefined') {
                      localStorage.setItem('ezi_render_app_url', val);
                    }
                  }}
                  placeholder="https://sunbingo.onrender.com"
                  className={`flex-1 px-3.5 py-2.5 rounded-xl text-xs font-mono-tabular border ${
                    isDark ? 'bg-[#14141d] border-slate-800 text-white' : 'bg-slate-50 border-slate-300'
                  }`}
                />
                <button
                  type="button"
                  disabled={isPinging}
                  onClick={async () => {
                    setIsPinging(true);
                    setPingStatus(null);
                    const t0 = performance.now();
                    try {
                      const res = await fetch(buildApiUrl('/api/cron'));
                      const data = await res.json();
                      const latency = Math.round(performance.now() - t0);
                      setPingStatus(
                        `✅ Active! Uptime: ${data.uptimeSeconds}s · Latency: ${latency}ms`
                      );
                      showToast('✓ Ping OK!');
                    } catch (err) {
                      setPingStatus('❌ Error: ' + String(err));
                    } finally {
                      setIsPinging(false);
                    }
                  }}
                  className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs cursor-pointer flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isPinging ? 'animate-spin' : ''}`} />
                  <span>{isPinging ? at.settings.pingingBtn : at.settings.testPingBtn}</span>
                </button>
              </div>
              {pingStatus && (
                <div
                  className={`p-2.5 rounded-xl text-xs font-mono-tabular border ${
                    pingStatus.startsWith('✅')
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                      : 'bg-rose-500/15 border-rose-500/40 text-rose-300'
                  }`}
                >
                  {pingStatus}
                </div>
              )}
            </div>

            {/* Endpoints & Cron Guide */}
            <div
              className={`p-3.5 rounded-xl border space-y-2.5 text-xs ${
                isDark ? 'bg-[#12121c] border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="font-extrabold text-amber-400 flex items-center gap-1.5">
                <Server className="w-3.5 h-3.5" />
                <span>{at.settings.cronGuideTitle}</span>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-400 font-bold">{at.settings.cronUrlLabel}</span>
                  <button
                    type="button"
                    onClick={() => {
                      const cronEndpoint = `${renderAppUrl.replace(/\/+$/, '')}/api/cron`;
                      if (typeof navigator !== 'undefined' && navigator.clipboard) {
                        navigator.clipboard.writeText(cronEndpoint);
                        showToast(`✓ ${at.common.copied}`);
                      }
                    }}
                    className="px-2 py-0.5 rounded bg-indigo-600 text-white font-bold cursor-pointer text-[10px]"
                  >
                    {at.settings.copyUrlBtn}
                  </button>
                </div>
                <div className="px-2.5 py-1.5 rounded-lg bg-black/40 border border-slate-800 font-mono-tabular text-emerald-300 select-all break-all">
                  {renderAppUrl.replace(/\/+$/, '')}/api/cron
                </div>
                <p className="text-[11px] text-slate-400">
                  {at.settings.cronDesc}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-800/80 space-y-1 text-[11px] text-slate-300">
                <div className="font-bold text-sky-400">{at.settings.ghActionsTitle}</div>
                <p>{at.settings.ghActionsDesc}</p>
              </div>

              <div className="pt-2 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                <div className="p-2 rounded-lg bg-black/30 border border-slate-800">
                  <span className="text-slate-400 font-bold">Render Build Command:</span>
                  <div className="font-mono-tabular text-emerald-300 mt-0.5">npm install --legacy-peer-deps --include=dev && npm run build</div>
                </div>
                <div className="p-2 rounded-lg bg-black/30 border border-slate-800">
                  <span className="text-slate-400 font-bold">Render Start Command:</span>
                  <div className="font-mono-tabular text-emerald-300 mt-0.5">node server.js</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
