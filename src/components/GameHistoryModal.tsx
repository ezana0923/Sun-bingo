import React, { useState, useMemo } from 'react';
import {
  X,
  RefreshCw,
  Calendar,
  Clock,
  XCircle,
  CheckCircle2,
  Eye,
} from 'lucide-react';
import { GameHistoryRecord, Language, WinnerAnnouncement } from '../types/bingo';
import { formatWinnerPhone } from '../utils/bingoEngine';

interface GameHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  history: GameHistoryRecord[];
  language?: Language;
  isDark: boolean;
  currentUserName?: string;
  currentUserPhone?: string;
  playedCartelasByMatchId?: Record<number, number[]>;
  onInspectWinnerCartela: (winner: WinnerAnnouncement) => void;
}

const HISTORY_MODAL_COPY: Record<
  Language,
  {
    title: string;
    closeTitle: string;
    refreshTitle: string;
    recentGames: string;
    myGames: string;
    allGames: string;
    wins: string;
    losses: string;
    emptyList: string;
    wonWord: string;
    lostWord: string;
    refWord: string;
    currency: string;
  }
> = {
  am: {
    title: 'የቢንጎ ታሪክ',
    closeTitle: 'ዝጋ',
    refreshTitle: 'ታሪክ አድስ',
    recentGames: 'የቅርብ ጨዋታዎች',
    myGames: 'የእኔ ጨዋታዎች',
    allGames: 'ሁሉም ጨዋታዎች',
    wins: 'ድሎች',
    losses: 'ያላሸነፍኩት',
    emptyList: 'በዚህ ምድብ ውስጥ ምንም ጨዋታ አልተገኘም።',
    wonWord: 'አሸንፈዋል',
    lostWord: 'አልተሳካም',
    refWord: 'መለያ፦',
    currency: 'ብር',
  },
  ti: {
    title: 'ታሪኽ ቢንጎ',
    closeTitle: 'ዕጸው',
    refreshTitle: 'ታሪኽ ኣሐድስ',
    recentGames: 'ናይ ቀረባ ጸወታታት',
    myGames: 'ናተይ ጸወታታት',
    allGames: 'ኩሎም ጸወታታት',
    wins: 'ዓወታት',
    losses: 'ዘይተዓወቱ',
    emptyList: 'ኣብዚ ምድብ ዝተረኽበ ጸወታ የለን።',
    wonWord: 'ተዓዊትኩም',
    lostWord: 'ኣይተዓወተን',
    refWord: 'መለለዪ፦',
    currency: 'ብር',
  },
  om: {
    title: 'Seenaa Biingoo',
    closeTitle: 'Cufi',
    refreshTitle: 'Seenaa Haaromsi',
    recentGames: 'Taphoota Dhiyoo',
    myGames: 'Taphoota Koo',
    allGames: 'Taphoota Hunda',
    wins: 'Injifannoowwan',
    losses: 'Kufaatiwwan',
    emptyList: 'Kutaalee kana keessatti taphni hin argamne.',
    wonWord: 'Moo’atteerta',
    lostWord: 'Hin milkoofne',
    refWord: 'Lakkoofsa:',
    currency: 'Birr',
  },
  en: {
    title: 'Bingo History',
    closeTitle: 'Close',
    refreshTitle: 'Refresh History',
    recentGames: 'Recent Games',
    myGames: 'My Games',
    allGames: 'All Games',
    wins: 'Wins',
    losses: 'Losses',
    emptyList: 'No games found in this category.',
    wonWord: 'Won',
    lostWord: 'Lost',
    refWord: 'Ref:',
    currency: 'ETB',
  },
};

function generateEziRef(matchId: number, index: number): string {
  const num = matchId && matchId > 0 ? matchId : 100000 + index * 137;
  return `EZI-${num}`;
}

function parseDateAndTime(rawTimestamp: string): { dateStr: string; timeStr: string } {
  const now = new Date();
  if (!rawTimestamp) {
    return {
      dateStr: now.toLocaleDateString('en-GB'),
      timeStr: now.toTimeString().slice(0, 5),
    };
  }
  const parsed = new Date(rawTimestamp);
  if (!Number.isNaN(parsed.getTime())) {
    const day = String(parsed.getDate()).padStart(2, '0');
    const month = String(parsed.getMonth() + 1).padStart(2, '0');
    const year = parsed.getFullYear();
    const hours = String(parsed.getHours()).padStart(2, '0');
    const mins = String(parsed.getMinutes()).padStart(2, '0');
    return {
      dateStr: `${day}/${month}/${year}`,
      timeStr: `${hours}:${mins}`,
    };
  }
  const parts = rawTimestamp.split(/[ ,]+/);
  return {
    dateStr: parts[0] || '06/10/2026',
    timeStr: (parts[1] || '08:00').slice(0, 5),
  };
}

export const GameHistoryModal: React.FC<GameHistoryModalProps> = ({
  isOpen,
  onClose,
  history,
  language = 'am',
  isDark,
  currentUserName,
  currentUserPhone,
  playedCartelasByMatchId = {},
  onInspectWinnerCartela,
}) => {
  const [mainTab, setMainTab] = useState<'recent' | 'my'>('my');
  const [subFilter, setSubFilter] = useState<'all' | 'wins' | 'losses'>('all');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const ht = HISTORY_MODAL_COPY[language] || HISTORY_MODAL_COPY.am;

  const localPlayedMap = useMemo<Record<number, number[]>>(() => {
    if (typeof window === 'undefined') return {};
    try {
      const raw = localStorage.getItem('ezi_played_rounds_by_match_v1');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch {
      // ignore
    }
    return {};
  }, [isOpen, history]);

  const enrichedList = useMemo(() => {
    const cleanMyName = (currentUserName || '').trim().toLowerCase();
    const cleanMyPhone = (currentUserPhone || '').trim();

    return history.map((item, idx) => {
      const fromProp = playedCartelasByMatchId[item.gameMatchId] || [];
      const fromStorage = localPlayedMap[item.gameMatchId] || [];
      const fromItem = item.myRegisteredCartelaIds || [];
      const fromServerByPhone =
        (cleanMyPhone && item.participantCartelasByPhone?.[cleanMyPhone]) || [];

      const wonCartelasByMe = item.winners
        .filter((w) => cleanMyName && w.userName.trim().toLowerCase() === cleanMyName)
        .map((w) => w.cartelaId);

      const mergedMyCartelas = Array.from(
        new Set([
          ...fromProp,
          ...fromStorage,
          ...fromItem,
          ...fromServerByPhone,
          ...wonCartelasByMe,
        ])
      );

      const didPlay =
        Boolean(item.playedByCurrentUser) ||
        mergedMyCartelas.length > 0 ||
        Boolean(cleanMyPhone && item.participantPhones?.includes(cleanMyPhone)) ||
        wonCartelasByMe.length > 0;

      const didWin = wonCartelasByMe.length > 0;
      const refCode = generateEziRef(item.gameMatchId, idx);
      const { dateStr, timeStr } = parseDateAndTime(item.timestamp);

      return {
        ...item,
        didPlay,
        didWin,
        myCartelas: mergedMyCartelas,
        refCode,
        dateStr,
        timeStr,
      };
    });
  }, [history, currentUserName, currentUserPhone, playedCartelasByMatchId, localPlayedMap]);

  const filteredList = useMemo(() => {
    const base =
      mainTab === 'my'
        ? enrichedList.some((r) => r.didPlay)
          ? enrichedList.filter((r) => r.didPlay)
          : enrichedList
        : enrichedList;

    if (subFilter === 'wins') {
      return base.filter((r) => r.didWin);
    }
    if (subFilter === 'losses') {
      return base.filter((r) => !r.didWin);
    }
    return base;
  }, [enrichedList, mainTab, subFilter]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/75 backdrop-blur-sm overflow-y-auto">
      <div
        className={`relative w-full max-w-lg max-h-[90vh] flex flex-col rounded-3xl border p-4 sm:p-6 shadow-2xl overflow-hidden ${
          isDark
            ? 'bg-gradient-to-b from-slate-900 via-[#111827] to-slate-950 border-slate-800 text-slate-100'
            : 'bg-gradient-to-b from-white via-slate-50 to-slate-100 border-slate-200 text-slate-900'
        }`}
      >
        {/* Close Button in top-right */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white cursor-pointer transition-colors"
          title={ht.closeTitle}
        >
          <X className="w-4 h-4" />
        </button>

        {/* Top Title + Refresh Icon */}
        <div className="flex items-center justify-center gap-2.5 pt-1 mb-3 shrink-0">
          <h2 className="text-xl sm:text-2xl font-black tracking-tight bg-gradient-to-r from-amber-400 via-orange-400 to-emerald-400 bg-clip-text text-transparent">
            {ht.title}
          </h2>
          <button
            type="button"
            onClick={() => {
              setIsRefreshing(true);
              setTimeout(() => setIsRefreshing(false), 500);
            }}
            title={ht.refreshTitle}
            className={`p-1.5 rounded-xl border transition-colors cursor-pointer active:scale-95 ${
              isDark
                ? 'bg-slate-800 border-slate-700 text-amber-400 hover:bg-slate-700'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <RefreshCw
              className={`w-4 h-4 stroke-[2.5] ${
                isRefreshing ? 'animate-spin' : ''
              }`}
            />
          </button>
        </div>

        {/* Primary Segmented Tabs */}
        <div
          className={`rounded-2xl p-1.5 grid grid-cols-2 gap-1.5 border mb-3 shrink-0 ${
            isDark
              ? 'bg-slate-950/90 border-slate-800'
              : 'bg-slate-200/80 border-slate-300'
          }`}
        >
          <button
            type="button"
            onClick={() => setMainTab('recent')}
            className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
              mainTab === 'recent'
                ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-md'
                : isDark
                ? 'text-slate-300 hover:bg-slate-800/70'
                : 'text-slate-700 hover:bg-white/60'
            }`}
          >
            {ht.recentGames}
          </button>
          <button
            type="button"
            onClick={() => setMainTab('my')}
            className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
              mainTab === 'my'
                ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-md'
                : isDark
                ? 'text-slate-300 hover:bg-slate-800/70'
                : 'text-slate-700 hover:bg-white/60'
            }`}
          >
            {ht.myGames}
          </button>
        </div>

        {/* Sub-filter Pills */}
        <div className="flex items-center justify-center gap-2 sm:gap-2.5 mb-3.5 shrink-0">
          {(
            [
              { id: 'all', label: ht.allGames },
              { id: 'wins', label: ht.wins },
              { id: 'losses', label: ht.losses },
            ] as const
          ).map((tab) => {
            const isActive = subFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubFilter(tab.id)}
                className={`px-4 sm:px-5 py-2 rounded-2xl text-xs sm:text-sm font-extrabold border transition-all cursor-pointer ${
                  isActive
                    ? isDark
                      ? 'bg-white text-slate-950 border-white shadow-md'
                      : 'bg-slate-900 text-white border-slate-900 shadow-md'
                    : isDark
                    ? 'bg-slate-800/90 text-slate-300 border-slate-700 hover:bg-slate-700'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Scrollable History Cards List */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-0.5">
          {filteredList.length === 0 ? (
            <div
              className={`rounded-2xl border py-12 text-center text-xs sm:text-sm font-bold ${
                isDark
                  ? 'bg-slate-900/70 border-slate-800 text-slate-400'
                  : 'bg-white border-slate-200 text-slate-500'
              }`}
            >
              {ht.emptyList}
            </div>
          ) : (
            filteredList.map((item) => {
              const firstWinner = item.winners[0];
              return (
                <div
                  key={item.id}
                  onClick={() => {
                    if (firstWinner) {
                      onInspectWinnerCartela({
                        cartelaId: firstWinner.cartelaId,
                        userName: firstWinner.userName,
                        userPhone: firstWinner.userPhone,
                        prizeAmount: firstWinner.prizeAmount,
                        winningCells: firstWinner.winningCells,
                        winningShapeGroups: firstWinner.winningShapeGroups,
                        lastBall: item.lastBall,
                        calledBallsSnapshot: item.calledBallsSnapshot,
                        patternTitle: item.patternTitle,
                        timestamp: item.timestamp,
                      });
                    }
                  }}
                  className={`rounded-2xl border p-4 sm:p-5 shadow-md transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    isDark
                      ? 'bg-slate-900/90 hover:bg-slate-800/90 border-slate-800'
                      : 'bg-white hover:bg-slate-50 border-slate-200'
                  }`}
                >
                  {/* Left: Status Icon + Title + Ref Code */}
                  <div className="flex items-center gap-3.5 min-w-0">
                    {item.didWin ? (
                      <div className="w-11 h-11 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-8 h-8 text-emerald-400 stroke-[2.25]" />
                      </div>
                    ) : (
                      <div className="w-11 h-11 rounded-full bg-rose-500/15 border border-rose-500/30 flex items-center justify-center shrink-0">
                        <XCircle className="w-8 h-8 text-rose-500 stroke-[2.25]" />
                      </div>
                    )}

                    <div className="space-y-0.5 min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-sm sm:text-base font-black tracking-tight ${
                            item.didWin
                              ? 'text-emerald-400'
                              : isDark
                              ? 'text-white'
                              : 'text-slate-900'
                          }`}
                        >
                          {item.didWin ? ht.wonWord : ht.lostWord}
                        </span>
                        {firstWinner && (
                          <span
                            className={`inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${
                              isDark
                                ? 'bg-slate-800 border-slate-700 text-amber-400'
                                : 'bg-amber-50 border-amber-200 text-amber-800'
                            }`}
                          >
                            <Eye className="w-3 h-3" />
                            <span>#{firstWinner.cartelaId}</span>
                          </span>
                        )}
                      </div>
                      <div
                        className={`text-xs sm:text-sm font-mono-tabular font-bold truncate ${
                          isDark ? 'text-slate-400' : 'text-slate-600'
                        }`}
                      >
                        {ht.refWord} {item.refCode}
                      </div>
                      {firstWinner && (
                        <div className="text-[11px] font-bold text-amber-300 flex items-center gap-1.5 truncate">
                          <span className={`font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>🏆 {firstWinner.userName}</span>
                          <span className={`font-mono-tabular ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                            📱 {formatWinnerPhone(firstWinner.userPhone)}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right: Date + Time + Stake/Prize Badge */}
                  <div className="flex flex-col items-end gap-1 shrink-0 text-right">
                    <div
                      className={`flex items-center gap-1.5 text-xs font-mono-tabular font-bold ${
                        isDark ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      <Calendar className="w-3.5 h-3.5 opacity-80" />
                      <span>{item.dateStr}</span>
                    </div>
                    <div
                      className={`flex items-center gap-1.5 text-xs font-mono-tabular font-bold ${
                        isDark ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5 opacity-80" />
                      <span>{item.timeStr}</span>
                    </div>
                    <span
                      className={`mt-0.5 px-3 py-0.5 rounded-full text-white text-xs font-mono-tabular font-extrabold shadow-xs ${
                        item.didWin ? 'bg-emerald-600' : 'bg-rose-600'
                      }`}
                    >
                      {item.didWin
                        ? `+${item.prizeAmount} ${ht.currency}`
                        : `${item.stakeAmount || 10} ${ht.currency}`}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
