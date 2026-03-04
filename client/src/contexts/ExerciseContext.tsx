import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

// Types
export interface ExerciseStep {
  type: "squeeze" | "relax" | "hold" | "rest";
  duration: number; // seconds
  label: string;
}

export interface ExerciseProgram {
  id: string;
  name: string;
  nameVi: string;
  description: string;
  level: number; // 1-10
  depthLabel: string; // "Mặt nước", "Vùng nông", "Vùng sâu", etc.
  steps: ExerciseStep[];
  totalDuration: number; // seconds
  reps: number;
}

export interface DayRecord {
  date: string; // YYYY-MM-DD
  programsCompleted: string[];
  totalTime: number; // seconds
}

export interface UserProgress {
  currentLevel: number;
  totalSessions: number;
  totalTime: number;
  currentStreak: number;
  longestStreak: number;
  lastTrainingDate: string | null;
  history: DayRecord[];
  unlockedLevels: number[];
}

// Programs data
const PROGRAMS: ExerciseProgram[] = [
  {
    id: "surface",
    name: "Surface",
    nameVi: "Mặt Nước",
    description: "Bắt đầu hành trình. Làm quen với cơ sàn chậu qua các bài tập cơ bản.",
    level: 1,
    depthLabel: "0m — Mặt Nước",
    steps: [
      { type: "squeeze", duration: 3, label: "Siết" },
      { type: "relax", duration: 3, label: "Thả" },
    ],
    totalDuration: 60,
    reps: 10,
  },
  {
    id: "shallow",
    name: "Shallow Waters",
    nameVi: "Vùng Nông",
    description: "Tăng thời gian giữ. Xây dựng nền tảng sức bền cho cơ sàn chậu.",
    level: 2,
    depthLabel: "10m — Vùng Nông",
    steps: [
      { type: "squeeze", duration: 5, label: "Siết" },
      { type: "relax", duration: 3, label: "Thả" },
    ],
    totalDuration: 80,
    reps: 10,
  },
  {
    id: "twilight",
    name: "Twilight Zone",
    nameVi: "Vùng Chạng Vạng",
    description: "Thêm bước giữ (hold) để tăng cường kiểm soát cơ sàn chậu.",
    level: 3,
    depthLabel: "50m — Vùng Chạng Vạng",
    steps: [
      { type: "squeeze", duration: 5, label: "Siết" },
      { type: "hold", duration: 3, label: "Giữ" },
      { type: "relax", duration: 3, label: "Thả" },
    ],
    totalDuration: 110,
    reps: 10,
  },
  {
    id: "midnight",
    name: "Midnight Zone",
    nameVi: "Vùng Nửa Đêm",
    description: "Tăng cường độ siết và thời gian giữ. Thử thách sức bền thực sự.",
    level: 4,
    depthLabel: "200m — Vùng Nửa Đêm",
    steps: [
      { type: "squeeze", duration: 7, label: "Siết" },
      { type: "hold", duration: 5, label: "Giữ" },
      { type: "relax", duration: 3, label: "Thả" },
    ],
    totalDuration: 150,
    reps: 10,
  },
  {
    id: "abyssal",
    name: "Abyssal Zone",
    nameVi: "Vùng Vực Thẳm",
    description: "Bài tập nâng cao với nhịp nhanh-chậm xen kẽ. Kiểm soát hoàn toàn.",
    level: 5,
    depthLabel: "1000m — Vực Thẳm",
    steps: [
      { type: "squeeze", duration: 2, label: "Siết nhanh" },
      { type: "relax", duration: 1, label: "Thả" },
      { type: "squeeze", duration: 2, label: "Siết nhanh" },
      { type: "relax", duration: 1, label: "Thả" },
      { type: "squeeze", duration: 10, label: "Siết sâu" },
      { type: "hold", duration: 5, label: "Giữ" },
      { type: "relax", duration: 4, label: "Thả" },
    ],
    totalDuration: 175,
    reps: 7,
  },
  {
    id: "hadal",
    name: "Hadal Zone",
    nameVi: "Vùng Hadal",
    description: "Cấp độ cao nhất. Bài tập phức hợp cho chiến binh thực thụ.",
    level: 6,
    depthLabel: "6000m — Hadal",
    steps: [
      { type: "squeeze", duration: 2, label: "Siết nhanh" },
      { type: "relax", duration: 1, label: "Thả" },
      { type: "squeeze", duration: 2, label: "Siết nhanh" },
      { type: "relax", duration: 1, label: "Thả" },
      { type: "squeeze", duration: 2, label: "Siết nhanh" },
      { type: "relax", duration: 1, label: "Thả" },
      { type: "squeeze", duration: 15, label: "Siết sâu" },
      { type: "hold", duration: 10, label: "Giữ" },
      { type: "relax", duration: 5, label: "Thả" },
    ],
    totalDuration: 240,
    reps: 6,
  },
];

const DEFAULT_PROGRESS: UserProgress = {
  currentLevel: 1,
  totalSessions: 0,
  totalTime: 0,
  currentStreak: 0,
  longestStreak: 0,
  lastTrainingDate: null,
  history: [],
  unlockedLevels: [1],
};

// Storage helpers
const STORAGE_KEY = "bigmanz_kegel_progress";

function loadProgress(): UserProgress {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error("Failed to load progress:", e);
  }
  return DEFAULT_PROGRESS;
}

function saveProgress(progress: UserProgress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    console.error("Failed to save progress:", e);
  }
}

// Context
interface ExerciseContextType {
  programs: ExerciseProgram[];
  progress: UserProgress;
  completeSession: (programId: string, duration: number) => void;
  getProgram: (id: string) => ExerciseProgram | undefined;
  isLevelUnlocked: (level: number) => boolean;
  resetProgress: () => void;
  getTodayRecord: () => DayRecord | undefined;
}

const ExerciseContext = createContext<ExerciseContextType | null>(null);

export function ExerciseProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<UserProgress>(loadProgress);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const getToday = () => new Date().toISOString().split("T")[0];

  const completeSession = useCallback((programId: string, duration: number) => {
    setProgress((prev) => {
      const today = getToday();
      const existingDay = prev.history.find((d) => d.date === today);
      let newHistory: DayRecord[];

      if (existingDay) {
        newHistory = prev.history.map((d) =>
          d.date === today
            ? {
                ...d,
                programsCompleted: [...d.programsCompleted, programId],
                totalTime: d.totalTime + duration,
              }
            : d
        );
      } else {
        newHistory = [
          ...prev.history,
          { date: today, programsCompleted: [programId], totalTime: duration },
        ];
      }

      // Calculate streak
      let newStreak = prev.currentStreak;
      if (prev.lastTrainingDate !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split("T")[0];
        if (prev.lastTrainingDate === yesterdayStr) {
          newStreak = prev.currentStreak + 1;
        } else if (prev.lastTrainingDate !== today) {
          newStreak = 1;
        }
      }

      // Unlock next level after 3 sessions at current level
      const program = PROGRAMS.find((p) => p.id === programId);
      const sessionsAtLevel = newHistory.reduce(
        (count, day) =>
          count +
          day.programsCompleted.filter((id) => {
            const p = PROGRAMS.find((pr) => pr.id === id);
            return p && p.level === program?.level;
          }).length,
        0
      );

      let newUnlocked = [...prev.unlockedLevels];
      if (program && sessionsAtLevel >= 3 && program.level < 6) {
        const nextLevel = program.level + 1;
        if (!newUnlocked.includes(nextLevel)) {
          newUnlocked.push(nextLevel);
        }
      }

      return {
        ...prev,
        totalSessions: prev.totalSessions + 1,
        totalTime: prev.totalTime + duration,
        currentStreak: newStreak,
        longestStreak: Math.max(prev.longestStreak, newStreak),
        lastTrainingDate: today,
        history: newHistory,
        unlockedLevels: newUnlocked,
        currentLevel: Math.max(prev.currentLevel, ...newUnlocked),
      };
    });
  }, []);

  const getProgram = useCallback(
    (id: string) => PROGRAMS.find((p) => p.id === id),
    []
  );

  const isLevelUnlocked = useCallback(
    (level: number) => progress.unlockedLevels.includes(level),
    [progress.unlockedLevels]
  );

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
  }, []);

  const getTodayRecord = useCallback(() => {
    const today = getToday();
    return progress.history.find((d) => d.date === today);
  }, [progress.history]);

  return (
    <ExerciseContext.Provider
      value={{
        programs: PROGRAMS,
        progress,
        completeSession,
        getProgram,
        isLevelUnlocked,
        resetProgress,
        getTodayRecord,
      }}
    >
      {children}
    </ExerciseContext.Provider>
  );
}

export function useExercise() {
  const context = useContext(ExerciseContext);
  if (!context) {
    throw new Error("useExercise must be used within ExerciseProvider");
  }
  return context;
}
