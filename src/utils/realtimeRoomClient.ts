import {
  GameHistoryRecord,
  GameStartNotificationEvent,
  HeroBannerAd,
  TransactionRecord,
  WinnerAnnouncement,
} from '../types/bingo';

export interface ServerLockedCartelaItem {
  cartelaId: number;
  ownerPhone: string;
  ownerName: string;
  clientId?: string;
  isRegistered: boolean;
  isBonus?: boolean;
  lockedAt: number;
}

export interface ServerRoomStatePayload {
  mode: 'fast' | 'regular';
  gameMatchId: number;
  isPlaying: boolean;
  isPaused: boolean;
  preGameCountdown: number | null;
  bingoClaimCountdown?: number | null;
  winnerDisplayCountdown: number | null;
  postGameResetCountdown?: number | null;
  hasRunPostGameCountdown?: boolean;
  calledBalls: number[];
  activeBall: number | null;
  callSpeedSec: number;
  stakeAmount: number;
  prizeAmount: number;
  activePatternId: number;
  activePatternCode?: string;
  jackpotPool: number;
  houseEarningsTotal: number;
  jackpotWonInRound: number;
  onlinePlayersCount: number;
  registeredCartelasCount?: number;
  blockedCartelaIds: number[];
  winnersList: WinnerAnnouncement[];
  lastVerifiedWinnerBanner: WinnerAnnouncement | null;
  gameHistory?: GameHistoryRecord[];
  adminRoomMessage?: string;
  adminRoomMessageAt?: string;
  bonusCartelasForOver20?: number;
  heroBanners?: {
    id: string;
    title: string;
    subtitle: string;
    badgeText: string;
    accentColor: 'blue' | 'emerald' | 'amber' | 'rose';
    imageUrl?: string;
    isActive: boolean;
  }[];
  bankAccounts?: {
    id: string;
    bankName: string;
    shortName: string;
    accountNumber: string;
    accountHolder: string;
    badgeBg: string;
    isActive?: boolean;
    ownerAgentId?: string;
    ownerAgentName?: string;
  }[];
  sha256Hash: string;
  lastBallTickAt: number;
  seq?: number;
  lastUpdated: number;
}

export interface OnlineUserPresenceItem {
  key: string;
  clientId?: string;
  phone: string;
  name: string;
  game: 'hub' | 'fast' | 'regular' | 'keno' | 'ramino';
  isOnline: boolean;
  sessionStartedAt: number;
  lastSeenAt: number;
  durationSeconds: number;
  balance?: number;
}

export interface RealtimeRoomSyncMessage {
  type: 'room:sync';
  changedMode: 'fast' | 'regular' | 'both';
  fastRoom: ServerRoomStatePayload;
  fastLockedCartelas: ServerLockedCartelaItem[];
  fastRoomsByStake?: Record<number, ServerRoomStatePayload>;
  fastLockedCartelasByStake?: Record<number, ServerLockedCartelaItem[]>;
  regularRoom: ServerRoomStatePayload;
  regularLockedCartelas: ServerLockedCartelaItem[];
  transactions?: TransactionRecord[];
  players?: {
    id: string;
    phone: string;
    name: string;
    balance: number;
    withdrawableBalance?: number;
    bonusBalance: number;
    nonWithdrawableBonus?: number;
    referralEarnings: number;
    referredCount: number;
    isBlocked: boolean;
  }[];
  onlineUsers?: OnlineUserPresenceItem[];
  homeAdsEnabled?: boolean;
  homeHeroAds?: HeroBannerAd[];
  homeHeroAdsVersion?: number;
  requireDepositApproval?: boolean;
  timestamp: number;
}

export type RealtimeRoomSyncListener = (
  msg: RealtimeRoomSyncMessage,
  isConnected: boolean
) => void;

export interface AgentAdminPermissions {
  canApproveDeposits: boolean;
  canApproveWithdrawals: boolean;
  canManageUsers: boolean;
  canControlGames: boolean;
  canBroadcast: boolean;
  canManageBanners: boolean;
  canManageBanks: boolean;
  canViewWebhook: boolean;
}

export interface AgentFinancialStats {
  agentId: string;
  totalDepositsApproved: number;
  totalWithdrawalsApproved: number;
  netCashflow: number;
  pendingDepositsCount: number;
  pendingWithdrawalsCount: number;
  approvedDepositsCount: number;
  approvedWithdrawalsCount: number;
  rejectedCount: number;
  todayDeposits: number;
  todayWithdrawals: number;
  totalTransactionsCount: number;
  banksCount: number;
  activeBanksCount: number;
}

export interface AgentAdminSummary {
  id: string;
  name: string;
  username: string;
  hasPin?: boolean;
  isActive: boolean;
  permissions: AgentAdminPermissions;
  createdAt: number;
  updatedAt?: number;
  lastLoginAt?: number;
  stats?: AgentFinancialStats;
}

export interface AdminSessionInfo {
  adminToken: string;
  role: 'super_admin' | 'agent';
  agentId?: string;
  username: string;
  name: string;
  permissions: AgentAdminPermissions;
}

const DEFAULT_EMPTY_PERMISSIONS: AgentAdminPermissions = {
  canApproveDeposits: false,
  canApproveWithdrawals: false,
  canManageUsers: false,
  canControlGames: false,
  canBroadcast: false,
  canManageBanners: false,
  canManageBanks: false,
  canViewWebhook: false,
};

let inMemoryAdminSession: AdminSessionInfo | null = null;
const adminSessionListeners = new Set<(session: AdminSessionInfo | null) => void>();

export function setAdminSession(payload: Partial<AdminSessionInfo> | null | undefined): AdminSessionInfo | null {
  if (!payload || typeof payload.adminToken !== 'string' || !payload.adminToken.trim()) {
    inMemoryAdminSession = null;
    adminSessionListeners.forEach((cb) => cb(null));
    return null;
  }
  const role: 'super_admin' | 'agent' = payload.role === 'agent' ? 'agent' : 'super_admin';
  const perms: AgentAdminPermissions =
    role === 'super_admin'
      ? {
          canApproveDeposits: true,
          canApproveWithdrawals: true,
          canManageUsers: true,
          canControlGames: true,
          canBroadcast: true,
          canManageBanners: true,
          canManageBanks: true,
          canViewWebhook: true,
        }
      : {
          canApproveDeposits: Boolean(payload.permissions?.canApproveDeposits),
          canApproveWithdrawals: Boolean(payload.permissions?.canApproveWithdrawals),
          canManageUsers: Boolean(payload.permissions?.canManageUsers),
          canControlGames: Boolean(payload.permissions?.canControlGames),
          canBroadcast: Boolean(payload.permissions?.canBroadcast),
          canManageBanners: Boolean(payload.permissions?.canManageBanners),
          canManageBanks: Boolean(payload.permissions?.canManageBanks),
          canViewWebhook: Boolean(payload.permissions?.canViewWebhook),
        };
  inMemoryAdminSession = {
    adminToken: payload.adminToken.trim(),
    role,
    agentId: role === 'agent' ? payload.agentId : undefined,
    username: typeof payload.username === 'string' ? payload.username : '',
    name: typeof payload.name === 'string' && payload.name.trim() ? payload.name.trim() : role === 'super_admin' ? 'Super Admin' : 'Agent',
    permissions: perms,
  };
  adminSessionListeners.forEach((cb) => cb(inMemoryAdminSession));
  return inMemoryAdminSession;
}

export function getAdminSession(): AdminSessionInfo | null {
  return inMemoryAdminSession;
}

export function clearAdminSession(): void {
  inMemoryAdminSession = null;
  adminSessionListeners.forEach((cb) => cb(null));
}

export function subscribeAdminSession(listener: (session: AdminSessionInfo | null) => void): () => void {
  adminSessionListeners.add(listener);
  return () => {
    adminSessionListeners.delete(listener);
  };
}

export function getAdminAuthHeaders(): Record<string, string> {
  if (!inMemoryAdminSession?.adminToken) {
    return {};
  }
  return {
    Authorization: `Bearer ${inMemoryAdminSession.adminToken}`,
    'x-admin-token': inMemoryAdminSession.adminToken,
  };
}

export function hasAdminSessionPermissions(
  required?: keyof AgentAdminPermissions
): boolean {
  if (!inMemoryAdminSession?.adminToken) return false;
  if (inMemoryAdminSession.role === 'super_admin') return true;
  if (!required) return true;
  return Boolean((inMemoryAdminSession.permissions || DEFAULT_EMPTY_PERMISSIONS)[required]);
}

const SHARED_BACKEND_BASE =
  typeof window !== 'undefined' &&
  (window.location.protocol === 'file:' ||
    !window.location.host ||
    window.location.origin === 'null')
    ? 'https://ais-pre-5o2vwpcgfgshkft456mpos-198161772381.europe-west2.run.app'
    : '';

export function getDeviceClientId(): string {
  if (typeof window === 'undefined') return 'srv-node';
  try {
    let cid = localStorage.getItem('ezi_device_client_id');
    if (!cid) {
      cid = `dev-${Math.random().toString(36).slice(2, 8)}-${Date.now().toString(36).slice(-4)}`;
      localStorage.setItem('ezi_device_client_id', cid);
    }
    return cid;
  } catch {
    return 'dev-default';
  }
}

export function getOrCreateDevicePlayerIdentity(): {
  id: string;
  name: string;
  phone: string;
  referralCode: string;
} {
  if (typeof window === 'undefined') {
    return { id: 'u-srv', name: 'Player', phone: '0900000000', referralCode: 'SUN000' };
  }
  const params = new URLSearchParams(window.location.search);
  const urlPhone = params.get('phone')?.trim();
  const urlName = params.get('name')?.trim();

  const tgUser = (
    window as unknown as {
      Telegram?: {
        WebApp?: {
          initDataUnsafe?: {
            user?: { id?: number; first_name?: string; username?: string };
          };
        };
      };
    }
  ).Telegram?.WebApp?.initDataUnsafe?.user;

  try {
    const savedRaw = localStorage.getItem('ezi_device_player_identity_v2');
    if (savedRaw) {
      const parsed = JSON.parse(savedRaw);
      if (parsed && parsed.phone && parsed.name) {
        if (urlPhone && urlPhone !== parsed.phone) {
          parsed.phone = urlPhone;
        }
        if (tgUser?.first_name && parsed.name.startsWith('Player_')) {
          parsed.name = tgUser.first_name;
        }
        localStorage.setItem('ezi_device_player_identity_v2', JSON.stringify(parsed));
        return parsed;
      }
    }
  } catch {
    // ignore
  }

  const cid = getDeviceClientId();
  // Generate a unique 4-digit suffix from the device client ID so every phone gets its own separate account!
  let hash = 0;
  for (let i = 0; i < cid.length; i++) {
    hash = (hash * 31 + cid.charCodeAt(i)) % 900000;
  }
  const sixDigits = String(100000 + Math.abs(hash)).slice(0, 6);
  const shortFour = sixDigits.slice(-4);

  const savedRegPhone = localStorage.getItem('ezi_registered_phone')?.trim();
  const phone =
    urlPhone ||
    (savedRegPhone && savedRegPhone !== '0942742684' ? savedRegPhone : '') ||
    `0911${sixDigits}`;

  const name =
    urlName ||
    tgUser?.first_name ||
    tgUser?.username ||
    `Player_${shortFour}`;

  const identity = {
    id: `u-${cid}`,
    name,
    phone,
    referralCode: `SUN${shortFour}`,
  };

  try {
    localStorage.setItem('ezi_device_player_identity_v2', JSON.stringify(identity));
  } catch {
    // ignore
  }
  return identity;
}

export function hasDeviceRegisteredPhone(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('registered') === '1' || params.get('phone')) {
      localStorage.setItem('ezi_phone_registered_v2', 'true');
      return true;
    }
    return localStorage.getItem('ezi_phone_registered_v2') === 'true';
  } catch {
    return false;
  }
}

export function saveDevicePlayerIdentity(name: string, phone: string) {
  if (typeof window === 'undefined') return;
  const current = getOrCreateDevicePlayerIdentity();
  const updated = {
    ...current,
    name: name.trim() || current.name,
    phone: phone.trim() || current.phone,
  };
  try {
    localStorage.setItem('ezi_device_player_identity_v2', JSON.stringify(updated));
    localStorage.setItem('ezi_registered_phone', updated.phone);
    localStorage.setItem('ezi_phone_registered_v2', 'true');
  } catch {
    // ignore
  }
}

export function normalizePhoneKey(phone?: string): string {
  const digits = String(phone || '').replace(/\D/g, '');
  if (digits.startsWith('251') && digits.length === 12) return `0${digits.slice(3)}`;
  if (digits.length === 9 && /^[79]/.test(digits)) return `0${digits}`;
  return digits || String(phone || '').trim();
}

interface TgCloudStorageLike {
  setItem?: (key: string, value: string, cb?: (err: unknown, stored?: boolean) => void) => void;
  getItem?: (key: string, cb: (err: unknown, value?: string) => void) => void;
  removeItem?: (key: string, cb?: (err: unknown, removed?: boolean) => void) => void;
}

function getTgCloudStorage(): TgCloudStorageLike | null {
  try {
    const wa = (
      window as unknown as {
        Telegram?: {
          WebApp?: {
            version?: string;
            isVersionAtLeast?: (ver: string) => boolean;
            CloudStorage?: TgCloudStorageLike;
          };
        };
      }
    )?.Telegram?.WebApp;
    if (!wa) return null;
    if (typeof wa.isVersionAtLeast === 'function') {
      if (!wa.isVersionAtLeast('6.9')) return null;
    } else if (wa.version) {
      const [maj = 0, min = 0] = String(wa.version).split('.').map(Number);
      if (maj < 6 || (maj === 6 && min < 9)) return null;
    } else {
      return null;
    }
    return wa.CloudStorage || null;
  } catch {
    return null;
  }
}

export function getTelegramInitData(): string {
  if (typeof window === 'undefined') return '';
  try {
    const initData = (
      window as unknown as {
        Telegram?: { WebApp?: { initData?: string } };
      }
    )?.Telegram?.WebApp?.initData;
    return typeof initData === 'string' ? initData.trim() : '';
  } catch {
    return '';
  }
}

export function getPlayerAuthHeaders(phone?: string): Record<string, string> {
  const tok = phone ? getSignedAccountToken(phone) : getAnyInMemoryAccountToken();
  const tgInit = getTelegramInitData();
  const headers: Record<string, string> = {};
  if (tok) headers['x-account-token'] = tok;
  if (tgInit) headers['x-telegram-init-data'] = tgInit;
  return headers;
}

const inMemoryAccountTokens = new Map<string, string>();

function getAnyInMemoryAccountToken(): string | null {
  for (const val of inMemoryAccountTokens.values()) {
    if (val) return val;
  }
  return null;
}

if (typeof window !== 'undefined') {
  try {
    localStorage.removeItem('sun_account_tokens_v1');
    localStorage.removeItem('ezi_telegram_bot_token');
  } catch {
    // ignore
  }
}

export function saveSignedAccountToken(phone?: string, token?: string): void {
  if (!phone || !token) return;
  const key = normalizePhoneKey(phone);
  if (!key) return;
  inMemoryAccountTokens.set(key, token);
  if (typeof window !== 'undefined' && token.includes('.')) {
    try {
      const cs = getTgCloudStorage();
      if (cs?.setItem) {
        cs.setItem(`sun_tok_${key}`, token, () => {
          // ignore CloudStorage quota/unsupported errors
        });
      }
    } catch {
      // ignore
    }
  }
}

export function getSignedAccountToken(phone?: string): string | null {
  if (!phone) return null;
  const key = normalizePhoneKey(phone);
  if (!key) return null;
  return inMemoryAccountTokens.get(key) || null;
}

export function clearSignedAccountToken(phone?: string): void {
  const cs = typeof window !== 'undefined' ? getTgCloudStorage() : null;
  if (!phone) {
    if (cs?.removeItem) {
      for (const k of inMemoryAccountTokens.keys()) {
        try {
          cs.removeItem(`sun_tok_${k}`, () => {});
        } catch {
          // ignore
        }
      }
    }
    inMemoryAccountTokens.clear();
    return;
  }
  const key = normalizePhoneKey(phone);
  if (key) {
    inMemoryAccountTokens.delete(key);
    if (cs?.removeItem) {
      try {
        cs.removeItem(`sun_tok_${key}`, () => {});
      } catch {
        // ignore
      }
    }
  }
}

export function recoverSignedAccountTokenFromCloudStorage(phone?: string): Promise<string | null> {
  if (typeof window === 'undefined' || !phone) return Promise.resolve(null);
  const existing = getSignedAccountToken(phone);
  if (existing) return Promise.resolve(existing);
  const key = normalizePhoneKey(phone);
  const cs = getTgCloudStorage();
  if (!key || !cs?.getItem) return Promise.resolve(null);
  return new Promise((resolve) => {
    let settled = false;
    const timer = window.setTimeout(() => {
      if (!settled) {
        settled = true;
        resolve(null);
      }
    }, 1500);
    try {
      cs.getItem!(`sun_tok_${key}`, (_err, val) => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        if (typeof val === 'string' && val.includes('.')) {
          saveSignedAccountToken(key, val);
          resolve(val);
        } else {
          resolve(null);
        }
      });
    } catch {
      window.clearTimeout(timer);
      resolve(null);
    }
  });
}

export function saveLocalWalletBalanceByPhone(phone?: string, balance?: number): void {
  if (typeof window === 'undefined' || !phone || typeof balance !== 'number' || Number.isNaN(balance)) {
    return;
  }
  const key = normalizePhoneKey(phone);
  if (!key) return;
  try {
    const raw = localStorage.getItem('sun_wallet_by_phone_v1');
    const map = raw ? (JSON.parse(raw) as Record<string, number>) : {};
    map[key] = Math.max(0, Number(balance));
    localStorage.setItem('sun_wallet_by_phone_v1', JSON.stringify(map));
    localStorage.setItem('sun_unified_wallet_balance_v1', String(Math.max(0, Number(balance))));
  } catch {
    // ignore
  }
}

export function getLocalWalletBalanceByPhone(phone?: string): number | null {
  if (typeof window === 'undefined' || !phone) return null;
  const key = normalizePhoneKey(phone);
  if (!key) return null;
  try {
    const raw = localStorage.getItem('sun_wallet_by_phone_v1');
    if (raw) {
      const map = JSON.parse(raw) as Record<string, number>;
      if (typeof map[key] === 'number' && !Number.isNaN(map[key]) && map[key] >= 0) {
        return map[key];
      }
    }
  } catch {
    // ignore
  }
  return null;
}

export function saveLocalTransactionsCache(txs: TransactionRecord[]): void {
  if (typeof window === 'undefined' || !Array.isArray(txs) || txs.length === 0) return;
  try {
    localStorage.setItem('sun_cached_transactions_v1', JSON.stringify(txs.slice(0, 250)));
  } catch {
    // ignore
  }
}

export function getLocalTransactionsCache(): TransactionRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem('sun_cached_transactions_v1');
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as TransactionRecord[]) : [];
  } catch {
    return [];
  }
}

export function buildApiUrl(path: string): string {
  if (SHARED_BACKEND_BASE) {
    return `${SHARED_BACKEND_BASE}${path}`;
  }
  return path;
}

export type GameNotificationListener = (event: GameStartNotificationEvent) => void;
const listeners = new Set<RealtimeRoomSyncListener>();
const gameNotifyListeners = new Set<GameNotificationListener>();
let wsInstance: WebSocket | null = null;
let sseInstance: EventSource | null = null;
let pollTimer: ReturnType<typeof setInterval> | null = null;
let isWsConnected = false;
let isSseConnected = false;
let lastRealtimePushAt = 0;
let lastFastSeqByStake: Record<number, number> = {};
let lastRegularSeq = 0;
let lastStateFingerprint = '';
let reconnectTimer: ReturnType<typeof setTimeout> | null = null;
let lastSyncMessage: RealtimeRoomSyncMessage | null = null;
let lastKnownHomeAdsVersion = -1;
let cachedHomeHeroAds: HeroBannerAd[] | undefined = undefined;
let cachedHomeAdsEnabled: boolean | undefined = undefined;
const seenNotifyIds = new Set<string>();

function emitGameNotifyToListeners(event?: GameStartNotificationEvent) {
  if (!event || !event.id) return;
  if (seenNotifyIds.has(event.id)) return;
  seenNotifyIds.add(event.id);
  if (seenNotifyIds.size > 100) {
    const first = seenNotifyIds.values().next().value;
    if (first) seenNotifyIds.delete(first);
  }
  gameNotifyListeners.forEach((cb) => {
    try {
      cb(event);
    } catch {
      // ignore listener errors
    }
  });
}

function notifyListeners(rawMsg: RealtimeRoomSyncMessage, fromStream = false) {
  if (!rawMsg) return;
  if (typeof rawMsg.homeAdsEnabled === 'boolean') {
    cachedHomeAdsEnabled = rawMsg.homeAdsEnabled;
  }
  if (Array.isArray(rawMsg.homeHeroAds)) {
    cachedHomeHeroAds = rawMsg.homeHeroAds;
    if (typeof rawMsg.homeHeroAdsVersion === 'number') {
      lastKnownHomeAdsVersion = rawMsg.homeHeroAdsVersion;
    } else {
      lastKnownHomeAdsVersion = Math.max(1, lastKnownHomeAdsVersion);
    }
  }
  const msg: RealtimeRoomSyncMessage = {
    ...rawMsg,
    ...(!Array.isArray(rawMsg.homeHeroAds) && cachedHomeHeroAds ? { homeHeroAds: cachedHomeHeroAds } : {}),
    ...(typeof rawMsg.homeAdsEnabled !== 'boolean' && typeof cachedHomeAdsEnabled === 'boolean'
      ? { homeAdsEnabled: cachedHomeAdsEnabled }
      : {}),
  };
  const fRoom = msg.fastRoom;
  const rRoom = msg.regularRoom;

  // Reject stale out-of-order HTTP responses that have an older sequence number,
  // but reset tracked seq if it dropped sharply (e.g. server restarted from seq 1).
  if (msg.fastRoomsByStake) {
    let anyStale = false;
    for (const stk of [10, 20, 50, 100]) {
      const rm = msg.fastRoomsByStake[stk];
      const prevSeq = lastFastSeqByStake[stk] || 0;
      if (rm?.seq && rm.seq < prevSeq) {
        if (prevSeq - rm.seq > 5) {
          lastFastSeqByStake[stk] = rm.seq;
        } else {
          anyStale = true;
        }
      }
    }
    if (anyStale && !fromStream) {
      return;
    }
    for (const stk of [10, 20, 50, 100]) {
      const rm = msg.fastRoomsByStake[stk];
      if (rm?.seq && rm.seq >= (lastFastSeqByStake[stk] || 0)) {
        lastFastSeqByStake[stk] = rm.seq;
      }
    }
  } else if (fRoom?.seq) {
    const stk = fRoom.stakeAmount || 10;
    const prevSeq = lastFastSeqByStake[stk] || 0;
    if (fRoom.seq < prevSeq) {
      if (!fromStream && prevSeq - fRoom.seq <= 5) {
        return;
      }
    }
    lastFastSeqByStake[stk] = fRoom.seq;
  }

  if (rRoom?.seq && rRoom.seq < lastRegularSeq) {
    if (!fromStream && lastRegularSeq - rRoom.seq <= 5) {
      return;
    }
  }
  if (rRoom?.seq) lastRegularSeq = rRoom.seq;

  // Deduplicate identical messages arriving simultaneously over WebSocket + SSE + HTTP Poll
  const txSummary = Array.isArray(msg.transactions)
    ? `${msg.transactions.length}:${msg.transactions[0]?.id || ''}:${msg.transactions
        .filter((t) => t.status === 'pending')
        .map((t) => `${t.id}:${t.type}:${t.amount}`)
        .join(',')}:${msg.transactions.filter((t) => t.status === 'approved').length}:${msg.transactions.filter((t) => t.status === 'rejected').length}`
    : '';
  const playersSummary = Array.isArray(msg.players)
    ? msg.players
        .map(
          (p) =>
            `${p.phone}:${p.name}:${p.balance}:${p.withdrawableBalance ?? ''}:${p.bonusBalance}:${p.nonWithdrawableBonus ?? ''}:${p.isBlocked}:${p.referredCount}`
        )
        .join(',')
    : '';
  const allFastSummary = msg.fastRoomsByStake
    ? [10, 20, 50, 100]
        .map((stk) => {
          const rm = msg.fastRoomsByStake?.[stk];
          const lk = msg.fastLockedCartelasByStake?.[stk];
          const lkSig = Array.isArray(lk) ? lk.map((x) => `${x.cartelaId}:${x.clientId || x.ownerPhone}`).join(',') : '';
          return `${stk}:${rm?.gameMatchId || 0}:${rm?.calledBalls?.length || 0}:${rm?.activeBall}:${rm?.preGameCountdown}:${rm?.winnerDisplayCountdown}:${rm?.isPlaying}:${rm?.isPaused}:${rm?.activePatternId || 1}:${rm?.activePatternCode || 'L'}:${rm?.callSpeedSec || 3}:${rm?.stakeAmount || stk}:${rm?.prizeAmount || 0}:${rm?.blockedCartelaIds?.length || 0}:${rm?.jackpotPool || 0}:${lkSig}:${rm?.gameHistory?.length || 0}:${rm?.adminRoomMessage || ''}:${rm?.bonusCartelasForOver20 ?? 5}:${rm?.heroBanners?.length ?? 0}`;
        })
        .join(';')
    : `${fRoom?.gameMatchId}:${fRoom?.calledBalls?.length || 0}:${fRoom?.activeBall}:${fRoom?.preGameCountdown}:${fRoom?.winnerDisplayCountdown}:${fRoom?.isPlaying}:${fRoom?.isPaused}:${fRoom?.activePatternId || 1}:${fRoom?.activePatternCode || 'L'}:${fRoom?.callSpeedSec || 3}:${fRoom?.stakeAmount || 10}:${fRoom?.prizeAmount || 0}:${fRoom?.blockedCartelaIds?.length || 0}:${fRoom?.jackpotPool || 0}:${msg.fastLockedCartelas?.length || 0}:${fRoom?.gameHistory?.length || 0}:${fRoom?.adminRoomMessage || ''}:${fRoom?.bonusCartelasForOver20 ?? 5}`;

  const bannerSig = Array.isArray((rRoom || fRoom)?.heroBanners)
    ? (rRoom || fRoom)!.heroBanners!.map((b) => `${b.id}:${b.title}:${b.imageUrl ? b.imageUrl.length : 0}`).join(',')
    : '';
  const homeAdsSig = Array.isArray(msg.homeHeroAds)
    ? msg.homeHeroAds
        .map(
          (b) =>
            `${b.id}:${b.title}:${b.subtitle}:${b.badgeText}:${b.ctaText || ''}:${b.targetGame || ''}:${b.isActive}:${b.imageUrl ? b.imageUrl.length : 0}:${b.translations ? JSON.stringify(b.translations) : ''}`
        )
        .join(',')
    : '';
  const bankSig = Array.isArray((rRoom || fRoom)?.bankAccounts)
    ? (rRoom || fRoom)!
        .bankAccounts!.map((b) => `${b.id}:${b.shortName}:${b.accountNumber}:${b.isActive !== false}`)
        .join(',')
    : '';
  const fingerprint = `${allFastSummary}|${rRoom?.gameMatchId}:${rRoom?.calledBalls?.length || 0}:${rRoom?.activeBall}:${rRoom?.preGameCountdown}:${rRoom?.bingoClaimCountdown}:${rRoom?.winnerDisplayCountdown}:${rRoom?.postGameResetCountdown ?? ''}:${rRoom?.isPlaying}:${rRoom?.isPaused}:${rRoom?.callSpeedSec || 5}:${rRoom?.winnersList?.length || 0}:${rRoom?.blockedCartelaIds?.length || 0}:${rRoom?.stakeAmount || 10}:${rRoom?.prizeAmount || 500}:${rRoom?.activePatternId || 5}:${rRoom?.activePatternCode || 'HH'}:${rRoom?.jackpotPool || 0}:${rRoom?.gameHistory?.length || 0}:${rRoom?.adminRoomMessage || ''}:${rRoom?.bonusCartelasForOver20 ?? 5}:${bannerSig}:${homeAdsSig}:${String(msg.homeAdsEnabled)}:${bankSig}|${txSummary}:${playersSummary}:${msg.requireDepositApproval}`;
  if (fingerprint === lastStateFingerprint) {
    return;
  }
  lastStateFingerprint = fingerprint;

  if (fromStream) {
    lastRealtimePushAt = Date.now();
  }

  lastSyncMessage = msg;
  listeners.forEach((cb) => {
    try {
      cb(msg, true);
    } catch {
      // ignore listener errors
    }
  });
}

function connectEventSource() {
  if (typeof window === 'undefined' || typeof EventSource === 'undefined') return;
  if (sseInstance && sseInstance.readyState !== EventSource.CLOSED) return;

  try {
    const sseUrl = buildApiUrl(`/api/live-room/stream?adsVer=${lastKnownHomeAdsVersion}`);
    const es = new EventSource(sseUrl, { withCredentials: true });
    sseInstance = es;

    es.onopen = () => {
      isSseConnected = true;
      isWsConnected = true;
      lastRealtimePushAt = Date.now();
    };

    es.onmessage = (event) => {
      try {
        const parsed = JSON.parse(event.data) as {
          type?: string;
          notification?: GameStartNotificationEvent;
          heroBanners?: HeroBannerAd[];
          ads?: HeroBannerAd[];
        };
        if (parsed && parsed.type === 'room:sync') {
          isSseConnected = true;
          isWsConnected = true;
          notifyListeners(parsed as unknown as RealtimeRoomSyncMessage, true);
        } else if (parsed && parsed.type === 'home:ads:sync') {
          const parsedEnabled = (parsed as { homeAdsEnabled?: boolean }).homeAdsEnabled;
          if (typeof parsedEnabled === 'boolean') {
            cachedHomeAdsEnabled = parsedEnabled;
          }
          const adsList = Array.isArray(parsed.heroBanners)
            ? parsed.heroBanners
            : Array.isArray(parsed.ads)
            ? parsed.ads
            : null;
          if (adsList) {
            cachedHomeHeroAds = adsList;
            if (typeof (parsed as { homeHeroAdsVersion?: number }).homeHeroAdsVersion === 'number') {
              lastKnownHomeAdsVersion = (parsed as { homeHeroAdsVersion?: number }).homeHeroAdsVersion!;
            }
          }
          if ((adsList || typeof parsedEnabled === 'boolean') && lastSyncMessage) {
            notifyListeners(
              {
                ...lastSyncMessage,
                ...(adsList ? { homeHeroAds: adsList } : {}),
                ...(typeof parsedEnabled === 'boolean' ? { homeAdsEnabled: parsedEnabled } : {}),
                timestamp: Date.now(),
              },
              true
            );
          } else if (adsList || typeof parsedEnabled === 'boolean') {
            listeners.forEach((cb) => {
              try {
                cb(
                  {
                    type: 'room:sync',
                    ...(adsList ? { homeHeroAds: adsList } : {}),
                    ...(typeof parsedEnabled === 'boolean' ? { homeAdsEnabled: parsedEnabled } : {}),
                    timestamp: Date.now(),
                  } as RealtimeRoomSyncMessage,
                  true
                );
              } catch {}
            });
          }
        } else if (parsed && parsed.type === 'game:notify' && parsed.notification) {
          emitGameNotifyToListeners(parsed.notification);
        }
      } catch {
        // ignore
      }
    };

    es.onerror = () => {
      isSseConnected = false;
      es.close();
      sseInstance = null;
      setTimeout(() => {
        if (listeners.size > 0 && (!wsInstance || wsInstance.readyState !== WebSocket.OPEN)) {
          connectEventSource();
        }
      }, 8000);
    };
  } catch {
    // ignore
  }
}

function startPollingBackup() {
  if (typeof window === 'undefined' || pollTimer) return;
  const fetchLatest = (force = false) => {
    if (listeners.size === 0) return;
    // Skip HTTP poll when real-time WebSocket or SSE is actively connected unless forced
    const streamActive =
      (wsInstance && wsInstance.readyState === WebSocket.OPEN) || isSseConnected;
    if (!force && streamActive && Date.now() - lastRealtimePushAt < 10000) {
      return;
    }
    if (!force && Date.now() - lastRealtimePushAt < 950) {
      return;
    }
    const devIdentity = getOrCreateDevicePlayerIdentity();
    fetch(
      buildApiUrl(
        `/api/live-room/state?mode=fast&clientId=${encodeURIComponent(
          getDeviceClientId()
        )}&phone=${encodeURIComponent(devIdentity.phone)}&name=${encodeURIComponent(
          devIdentity.name
        )}&adsVer=${lastKnownHomeAdsVersion}&_t=${Date.now()}`
      ),
      {
        cache: 'no-store',
        credentials: 'include',
        headers: {
          ...getAdminAuthHeaders(),
          ...getPlayerAuthHeaders(devIdentity.phone),
        },
      }
    )
      .then((r) => r.json())
      .then((data) => {
        if (data?.ok && data.accountToken && data.player?.phone) {
          saveSignedAccountToken(data.player.phone, data.accountToken);
        }
        if (data?.ok && (data.fastRoom || data.regularRoom)) {
          isWsConnected = true;
          notifyListeners(
            {
              type: 'room:sync',
              changedMode: 'both',
              fastRoom: data.fastRoom || data.room,
              fastLockedCartelas: data.fastLockedCartelas || data.lockedCartelas || [],
              fastRoomsByStake: data.fastRoomsByStake,
              fastLockedCartelasByStake: data.fastLockedCartelasByStake,
              regularRoom: data.regularRoom || data.room,
              regularLockedCartelas: data.regularLockedCartelas || [],
              transactions: data.transactions,
              players: data.players,
              homeAdsEnabled: data.homeAdsEnabled,
              homeHeroAds: data.homeHeroAds,
              homeHeroAdsVersion: data.homeHeroAdsVersion,
              requireDepositApproval: data.requireDepositApproval,
              timestamp: Date.now(),
            },
            false
          );
        }
      })
      .catch(() => {
        // ignore
      });
  };
  fetchLatest(false);
  pollTimer = setInterval(() => fetchLatest(false), 10000);
}

function connectWebSocket() {
  if (typeof window === 'undefined') return;
  startPollingBackup();

  if (
    wsInstance &&
    (wsInstance.readyState === WebSocket.OPEN ||
      wsInstance.readyState === WebSocket.CONNECTING)
  ) {
    return;
  }

  try {
    const wsUrl = SHARED_BACKEND_BASE
      ? `${SHARED_BACKEND_BASE.replace(/^http/, 'ws')}/ws/bingo`
      : `${window.location.protocol === 'https:' ? 'wss:' : 'ws:'}//${window.location.host}/ws/bingo`;
    const ws = new WebSocket(wsUrl);
    wsInstance = ws;

    ws.onopen = () => {
      isWsConnected = true;
      lastRealtimePushAt = Date.now();
      // Close fallback SSE stream whenever WebSocket is active to prevent duplicate traffic
      if (sseInstance) {
        try {
          sseInstance.close();
        } catch {}
        sseInstance = null;
        isSseConnected = false;
      }
    };

    ws.onmessage = (event) => {
      try {
        const parsed = JSON.parse(event.data) as {
          type?: string;
          notification?: GameStartNotificationEvent;
          heroBanners?: HeroBannerAd[];
          ads?: HeroBannerAd[];
        };
        if (parsed && parsed.type === 'room:sync') {
          isWsConnected = true;
          notifyListeners(parsed as unknown as RealtimeRoomSyncMessage, true);
        } else if (parsed && parsed.type === 'home:ads:sync') {
          const parsedEnabled = (parsed as { homeAdsEnabled?: boolean }).homeAdsEnabled;
          if (typeof parsedEnabled === 'boolean') {
            cachedHomeAdsEnabled = parsedEnabled;
          }
          const adsList = Array.isArray(parsed.heroBanners)
            ? parsed.heroBanners
            : Array.isArray(parsed.ads)
            ? parsed.ads
            : null;
          if (adsList) {
            cachedHomeHeroAds = adsList;
            if (typeof (parsed as { homeHeroAdsVersion?: number }).homeHeroAdsVersion === 'number') {
              lastKnownHomeAdsVersion = (parsed as { homeHeroAdsVersion?: number }).homeHeroAdsVersion!;
            }
          }
          if ((adsList || typeof parsedEnabled === 'boolean') && lastSyncMessage) {
            notifyListeners(
              {
                ...lastSyncMessage,
                ...(adsList ? { homeHeroAds: adsList } : {}),
                ...(typeof parsedEnabled === 'boolean' ? { homeAdsEnabled: parsedEnabled } : {}),
                timestamp: Date.now(),
              },
              true
            );
          } else if (adsList || typeof parsedEnabled === 'boolean') {
            listeners.forEach((cb) => {
              try {
                cb(
                  {
                    type: 'room:sync',
                    ...(adsList ? { homeHeroAds: adsList } : {}),
                    ...(typeof parsedEnabled === 'boolean' ? { homeAdsEnabled: parsedEnabled } : {}),
                    timestamp: Date.now(),
                  } as RealtimeRoomSyncMessage,
                  true
                );
              } catch {}
            });
          }
        } else if (parsed && parsed.type === 'game:notify' && parsed.notification) {
          emitGameNotifyToListeners(parsed.notification);
        }
      } catch {
        // ignore invalid json
      }
    };

    ws.onclose = () => {
      wsInstance = null;
      if (listeners.size > 0) {
        connectEventSource();
      }
      if (reconnectTimer) clearTimeout(reconnectTimer);
      reconnectTimer = setTimeout(() => {
        if (listeners.size > 0) {
          connectWebSocket();
        }
      }, 3000);
    };

    ws.onerror = () => {
      if (listeners.size > 0 && !sseInstance) {
        connectEventSource();
      }
    };
  } catch {
    if (listeners.size > 0) {
      connectEventSource();
    }
  }
}

export function subscribeRealtimeRoomSync(listener: RealtimeRoomSyncListener): () => void {
  listeners.add(listener);
  connectWebSocket();
  if (lastSyncMessage) {
    listener(lastSyncMessage, isWsConnected);
  }
  return () => {
    listeners.delete(listener);
  };
}

export function subscribeGameNotifications(listener: GameNotificationListener): () => void {
  gameNotifyListeners.add(listener);
  connectWebSocket();
  return () => {
    gameNotifyListeners.delete(listener);
  };
}

export async function dispatchServerRoomAction(
  payload: Record<string, unknown>
): Promise<{
  ok: boolean;
  room?: ServerRoomStatePayload;
  fastRoom?: ServerRoomStatePayload;
  fastRoomsByStake?: Record<number, ServerRoomStatePayload>;
  fastLockedCartelasByStake?: Record<number, ServerLockedCartelaItem[]>;
  regularRoom?: ServerRoomStatePayload;
}> {
  try {
    const res = await fetch(buildApiUrl('/api/live-room/action'), {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...getAdminAuthHeaders(),
      },
      body: JSON.stringify({
        ...payload,
        clientId: getDeviceClientId(),
      }),
    });
    const data = await res.json();
    if (data && (data.fastRoom || data.regularRoom)) {
      notifyListeners({
        type: 'room:sync',
        changedMode: (payload.mode as 'fast' | 'regular') || 'both',
        fastRoom: data.fastRoom,
        fastLockedCartelas: data.fastLockedCartelas || [],
        fastRoomsByStake: data.fastRoomsByStake,
        fastLockedCartelasByStake: data.fastLockedCartelasByStake,
        regularRoom: data.regularRoom,
        regularLockedCartelas: data.regularLockedCartelas || [],
        players: data.players,
        transactions: data.transactions,
        timestamp: Date.now(),
      });
    }
    return data;
  } catch {
    return { ok: false };
  }
}
