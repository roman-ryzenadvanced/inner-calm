import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { SessionMode, BLSMode, AmbientSoundType } from './audio-engine';

// ---- Types ----
export interface SessionRecord {
  id: string;
  date: string; // ISO
  mode: SessionMode;
  blsMode: BLSMode;
  duration: number; // seconds
  sudBefore: number;
  sudAfter: number;
  pointsEarned: number;
}

export interface Goal {
  id: string;
  type: 'sessions_total' | 'sessions_week' | 'sud_target' | 'streak' | 'minutes_total';
  target: number;
  current: number;
  completed: boolean;
  createdAt: string;
  completedAt?: string;
}

export interface ProgressState {
  // Scoring
  totalPoints: number;
  level: number;
  currentStreak: number;
  bestStreak: number;
  totalSessions: number;
  totalMinutes: number;
  lastSessionDate: string | null; // ISO date string YYYY-MM-DD

  // History
  history: SessionRecord[];

  // Goals
  goals: Goal[];

  // Cloud
  saveToken: string | null;

  // Actions
  recordSession: (rec: Omit<SessionRecord, 'id' | 'pointsEarned'>) => number;
  addGoal: (type: Goal['type'], target: number) => void;
  removeGoal: (id: string) => void;
  updateGoals: () => void;
  setSaveToken: (token: string) => void;
  getWeeklySessionCount: () => number;
  getTodaySessionCount: () => number;
  getAvgSUD: () => number;
}

function calculatePoints(duration: number, sudBefore: number, sudAfter: number): number {
  let pts = Math.round(duration / 10); // 1 point per 10 seconds
  const reduction = sudBefore - sudAfter;
  if (reduction > 0) pts += reduction * 5; // 5 points per SUD point reduced
  if (reduction >= 3) pts += 20; // bonus for significant reduction
  if (duration >= 300) pts += 15; // bonus for 5+ min sessions
  if (duration >= 600) pts += 30; // bonus for 10+ min
  return Math.max(pts, 5); // minimum 5 points
}

function calcLevel(points: number): number {
  // Level thresholds: 0, 50, 150, 300, 500, 800, 1200, 1800, 2500, 3500, 5000...
  const thresholds = [0, 50, 150, 300, 500, 800, 1200, 1800, 2500, 3500, 5000, 7000, 10000];
  let lvl = 1;
  for (let i = 1; i < thresholds.length; i++) {
    if (points >= thresholds[i]) lvl = i + 1;
    else break;
  }
  return lvl;
}

function getToday(): string {
  return new Date().toISOString().split('T')[0];
}

function getWeekStart(): string {
  const d = new Date();
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(d.setDate(diff));
  return monday.toISOString().split('T')[0];
}

function dateDiffDays(a: string, b: string): number {
  const da = new Date(a);
  const db = new Date(b);
  return Math.round((db.getTime() - da.getTime()) / (1000 * 60 * 60 * 24));
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      totalPoints: 0,
      level: 1,
      currentStreak: 0,
      bestStreak: 0,
      totalSessions: 0,
      totalMinutes: 0,
      lastSessionDate: null,
      history: [],
      goals: [],
      saveToken: null,

      recordSession: (rec) => {
        const pts = calculatePoints(rec.duration, rec.sudBefore, rec.sudAfter);
        const today = getToday();
        const prevDate = get().lastSessionDate;
        const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

        let streak = get().currentStreak;
        if (prevDate === today) {
          // Same day, streak unchanged
        } else if (prevDate === yesterday) {
          streak += 1;
        } else {
          streak = 1;
        }

        const newBest = Math.max(streak, get().bestStreak);
        const newTotal = get().totalPoints + pts;
        const newLevel = calcLevel(newTotal);

        const record: SessionRecord = {
          ...rec,
          id: crypto.randomUUID(),
          pointsEarned: pts,
        };

        set({
          totalPoints: newTotal,
          level: newLevel,
          currentStreak: streak,
          bestStreak: newBest,
          totalSessions: get().totalSessions + 1,
          totalMinutes: get().totalMinutes + Math.round(rec.duration / 60),
          lastSessionDate: today,
          history: [record, ...get().history].slice(0, 200),
        });

        // Update goals after recording
        setTimeout(() => get().updateGoals(), 50);

        return pts;
      },

      addGoal: (type, target) => {
        const goal: Goal = {
          id: crypto.randomUUID(),
          type,
          target,
          current: 0,
          completed: false,
          createdAt: getToday(),
        };
        set({ goals: [...get().goals, goal] });
      },

      removeGoal: (id) => {
        set({ goals: get().goals.filter(g => g.id !== id) });
      },

      updateGoals: () => {
        const state = get();
        const weeklyCount = state.getWeeklySessionCount();
        const updated = state.goals.map(g => {
          if (g.completed) return g;
          let current = 0;
          switch (g.type) {
            case 'sessions_total': current = state.totalSessions; break;
            case 'sessions_week': current = weeklyCount; break;
            case 'minutes_total': current = state.totalMinutes; break;
            case 'streak': current = state.currentStreak; break;
            case 'sud_target':
              // Check if any recent session achieved this SUD
              current = state.history.some(h => h.sudAfter <= g.target) ? g.target : 0;
              break;
          }
          const completed = current >= g.target;
          return {
            ...g,
            current,
            completed,
            completedAt: completed ? new Date().toISOString() : undefined,
          };
        });
        set({ goals: updated });
      },

      setSaveToken: (token) => set({ saveToken: token }),

      getWeeklySessionCount: () => {
        const weekStart = getWeekStart();
        return get().history.filter(h => h.date >= weekStart).length;
      },

      getTodaySessionCount: () => {
        const today = getToday();
        return get().history.filter(h => h.date.startsWith(today)).length;
      },

      getAvgSUD: () => {
        const h = get().history;
        if (h.length === 0) return 0;
        return Math.round(h.reduce((sum, s) => sum + s.sudAfter, 0) / h.length * 10) / 10;
      },
    }),
    {
      name: 'emdr-progress',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        totalPoints: state.totalPoints,
        level: state.level,
        currentStreak: state.currentStreak,
        bestStreak: state.bestStreak,
        totalSessions: state.totalSessions,
        totalMinutes: state.totalMinutes,
        lastSessionDate: state.lastSessionDate,
        history: state.history.slice(0, 50), // keep last 50 in localStorage
        goals: state.goals,
        saveToken: state.saveToken,
      }),
    }
  )
);