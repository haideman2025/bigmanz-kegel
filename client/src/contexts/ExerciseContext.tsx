import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

// Types
export type TrainingCategory = "kegel" | "meditation" | "bodyweight";

export interface ExerciseStep {
  type: "squeeze" | "relax" | "hold" | "rest" | "inhale" | "exhale" | "active" | "pause";
  duration: number;
  label: string;
  instruction?: string;
}

export interface ExerciseProgram {
  id: string;
  category: TrainingCategory;
  name: string;
  nameVi: string;
  description: string;
  level: number;
  depthLabel: string;
  steps: ExerciseStep[];
  totalDuration: number;
  reps: number;
  image?: string;
  productTip?: string;
}

export interface DayRecord {
  date: string;
  programsCompleted: string[];
  totalTime: number;
  categories: TrainingCategory[];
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
  categoryStats: Record<TrainingCategory, { sessions: number; totalTime: number }>;
}

// CDN URLs
const CDN = {
  squeeze: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-step2-squeeze-2rjZJnhqPRFdFkPrjqTvPT.png",
  hold: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-step3-hold-gTUQxHVBrqcN7xtABPFhAi.png",
  relax: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-step4-relax-j8BUhVYsGNKNNwvFkRzLFi.png",
  breathing: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-step5-breathing-kZjCuAjTpXp3pJALVjJVmh.png",
  quickSqueeze: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-quick-squeeze-4aCVbLMRKuT2xGBwGjfCjp.png",
  endurance: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-endurance-hold-bBhXLN2XFCqFnCcqN2JMQH.png",
  staircase: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-staircase-dxkfJqGkGXJjZXDqJJcXVP.png",
  posture: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-posture-correct-5JHxwNKDdKSJJBfqmqwHKi.png",
  positions: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-positions-guide-2ypyaLRQzSCNJcVpKBRzuX.png",
  meditation: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/meditation-guide-AaWGbPxF5C9qWJNrHXAvQU.webp",
  findMuscle: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-step1-find-muscle-gvUxFYCLjWKPtEE5pVEbSn.png",
};

// ========== KEGEL PROGRAMS ==========
const KEGEL_PROGRAMS: ExerciseProgram[] = [
  {
    id: "surface",
    category: "kegel",
    name: "Surface",
    nameVi: "Mặt Nước",
    description: "Bắt đầu hành trình. Làm quen với cơ sàn chậu qua các bài tập cơ bản.",
    level: 1,
    depthLabel: "0m — Mặt Nước",
    steps: [
      { type: "squeeze", duration: 3, label: "Siết", instruction: "Siết cơ sàn chậu như đang nhịn tiểu" },
      { type: "relax", duration: 3, label: "Thả", instruction: "Thả lỏng hoàn toàn, hít vào nhẹ nhàng" },
    ],
    totalDuration: 60,
    reps: 10,
    image: CDN.squeeze,
    productTip: "Sử dụng F1 DEPTH FOUNDATION trước khi tập để tăng lưu thông máu vùng sàn chậu",
  },
  {
    id: "shallow",
    category: "kegel",
    name: "Shallow Waters",
    nameVi: "Vùng Nông",
    description: "Tăng thời gian giữ. Xây dựng nền tảng sức bền cho cơ sàn chậu.",
    level: 2,
    depthLabel: "10m — Vùng Nông",
    steps: [
      { type: "squeeze", duration: 5, label: "Siết", instruction: "Siết chặt và giữ đều" },
      { type: "relax", duration: 3, label: "Thả", instruction: "Thả từ từ, cảm nhận cơ giãn ra" },
    ],
    totalDuration: 80,
    reps: 10,
    image: CDN.endurance,
    productTip: "Kết hợp F1 Gel massage vùng đáy chậu giúp tăng hiệu quả tập luyện",
  },
  {
    id: "twilight",
    category: "kegel",
    name: "Twilight Zone",
    nameVi: "Vùng Chạng Vạng",
    description: "Thêm bước giữ (hold) để tăng cường kiểm soát cơ sàn chậu.",
    level: 3,
    depthLabel: "50m — Vùng Chạng Vạng",
    steps: [
      { type: "squeeze", duration: 5, label: "Siết", instruction: "Siết mạnh từ đáy lên" },
      { type: "hold", duration: 3, label: "Giữ", instruction: "Giữ nguyên lực siết, thở đều" },
      { type: "relax", duration: 3, label: "Thả", instruction: "Thả từ từ, hít vào sâu" },
    ],
    totalDuration: 110,
    reps: 10,
    image: CDN.hold,
    productTip: "C1 DEPTH CONTROL giúp tăng cường kiểm soát — sử dụng trước khi cần",
  },
  {
    id: "midnight",
    category: "kegel",
    name: "Midnight Zone",
    nameVi: "Vùng Nửa Đêm",
    description: "Tăng cường độ siết và thời gian giữ. Thử thách sức bền thực sự.",
    level: 4,
    depthLabel: "200m — Vùng Nửa Đêm",
    steps: [
      { type: "squeeze", duration: 7, label: "Siết", instruction: "Siết tối đa lực" },
      { type: "hold", duration: 5, label: "Giữ", instruction: "Giữ vững, không dao động" },
      { type: "relax", duration: 3, label: "Thả", instruction: "Thả hoàn toàn, thở sâu" },
    ],
    totalDuration: 150,
    reps: 10,
    image: CDN.staircase,
  },
  {
    id: "abyssal",
    category: "kegel",
    name: "Abyssal Zone",
    nameVi: "Vùng Vực Thẳm",
    description: "Bài tập nâng cao với nhịp nhanh-chậm xen kẽ. Kiểm soát hoàn toàn.",
    level: 5,
    depthLabel: "1000m — Vực Thẳm",
    steps: [
      { type: "squeeze", duration: 2, label: "Siết nhanh", instruction: "Siết nhanh, dứt khoát" },
      { type: "relax", duration: 1, label: "Thả", instruction: "Thả nhanh" },
      { type: "squeeze", duration: 2, label: "Siết nhanh", instruction: "Siết lại ngay" },
      { type: "relax", duration: 1, label: "Thả", instruction: "Thả nhanh" },
      { type: "squeeze", duration: 10, label: "Siết sâu", instruction: "Siết sâu, giữ lâu" },
      { type: "hold", duration: 5, label: "Giữ", instruction: "Giữ tối đa" },
      { type: "relax", duration: 4, label: "Thả", instruction: "Thả từ từ, phục hồi" },
    ],
    totalDuration: 175,
    reps: 7,
    image: CDN.quickSqueeze,
  },
  {
    id: "hadal",
    category: "kegel",
    name: "Hadal Zone",
    nameVi: "Vùng Hadal",
    description: "Cấp độ cao nhất. Bài tập phức hợp cho chiến binh thực thụ.",
    level: 6,
    depthLabel: "6000m — Hadal",
    steps: [
      { type: "squeeze", duration: 2, label: "Siết nhanh", instruction: "Siết nhanh liên tục" },
      { type: "relax", duration: 1, label: "Thả", instruction: "Thả" },
      { type: "squeeze", duration: 2, label: "Siết nhanh", instruction: "Siết" },
      { type: "relax", duration: 1, label: "Thả", instruction: "Thả" },
      { type: "squeeze", duration: 2, label: "Siết nhanh", instruction: "Siết" },
      { type: "relax", duration: 1, label: "Thả", instruction: "Thả" },
      { type: "squeeze", duration: 15, label: "Siết sâu", instruction: "Siết tối đa, giữ thật lâu" },
      { type: "hold", duration: 10, label: "Giữ", instruction: "Giữ vững, thở đều" },
      { type: "relax", duration: 5, label: "Thả", instruction: "Thả hoàn toàn, phục hồi" },
    ],
    totalDuration: 240,
    reps: 6,
    image: CDN.posture,
  },
];

// ========== MEDITATION PROGRAMS ==========
const MEDITATION_PROGRAMS: ExerciseProgram[] = [
  {
    id: "calm-breath",
    category: "meditation",
    name: "Calm Breath",
    nameVi: "Hơi Thở Tĩnh Lặng",
    description: "Kỹ thuật thở 4-7-8 giúp giảm stress, cải thiện giấc ngủ và tăng testosterone tự nhiên.",
    level: 1,
    depthLabel: "Cơ bản",
    steps: [
      { type: "inhale", duration: 4, label: "Hít vào", instruction: "Hít vào bằng mũi, đếm đến 4" },
      { type: "hold", duration: 7, label: "Giữ hơi", instruction: "Giữ hơi thở, đếm đến 7" },
      { type: "exhale", duration: 8, label: "Thở ra", instruction: "Thở ra bằng miệng, đếm đến 8" },
    ],
    totalDuration: 114,
    reps: 6,
    image: CDN.meditation,
    productTip: "Thư giãn sau khi tập với F1 DEPTH FOUNDATION — massage nhẹ nhàng giúp lưu thông máu",
  },
  {
    id: "box-breathing",
    category: "meditation",
    name: "Box Breathing",
    nameVi: "Thở Hộp Vuông",
    description: "Kỹ thuật thở của Navy SEALs. Tăng tập trung, giảm cortisol, cải thiện sức khỏe tinh thần.",
    level: 1,
    depthLabel: "Cơ bản",
    steps: [
      { type: "inhale", duration: 4, label: "Hít vào", instruction: "Hít vào đều qua mũi" },
      { type: "hold", duration: 4, label: "Giữ", instruction: "Giữ hơi thở" },
      { type: "exhale", duration: 4, label: "Thở ra", instruction: "Thở ra từ từ qua miệng" },
      { type: "hold", duration: 4, label: "Giữ", instruction: "Giữ phổi trống" },
    ],
    totalDuration: 128,
    reps: 8,
    image: CDN.meditation,
  },
  {
    id: "power-breath",
    category: "meditation",
    name: "Power Breath",
    nameVi: "Hơi Thở Sức Mạnh",
    description: "Kỹ thuật Wim Hof cải tiến. Tăng năng lượng, tăng cường hệ miễn dịch và sản sinh testosterone.",
    level: 2,
    depthLabel: "Nâng cao",
    steps: [
      { type: "inhale", duration: 2, label: "Hít mạnh", instruction: "Hít vào mạnh và sâu qua mũi" },
      { type: "exhale", duration: 2, label: "Thở ra", instruction: "Thở ra nhanh qua miệng" },
      { type: "inhale", duration: 2, label: "Hít mạnh", instruction: "Hít vào mạnh" },
      { type: "exhale", duration: 2, label: "Thở ra", instruction: "Thở ra nhanh" },
      { type: "inhale", duration: 2, label: "Hít sâu", instruction: "Hít vào thật sâu" },
      { type: "hold", duration: 15, label: "Giữ hơi", instruction: "Giữ hơi thở tối đa" },
      { type: "exhale", duration: 5, label: "Thở ra", instruction: "Thở ra từ từ, thư giãn" },
    ],
    totalDuration: 180,
    reps: 6,
    image: CDN.breathing,
  },
];

// ========== BODYWEIGHT PROGRAMS ==========
const BODYWEIGHT_PROGRAMS: ExerciseProgram[] = [
  {
    id: "pelvic-bridge",
    category: "bodyweight",
    name: "Pelvic Bridge",
    nameVi: "Nâng Hông",
    description: "Tăng cường cơ sàn chậu, cơ mông và cơ lõi. Cải thiện tuần hoàn máu vùng chậu.",
    level: 1,
    depthLabel: "Cơ bản",
    steps: [
      { type: "active", duration: 5, label: "Nâng hông", instruction: "Nằm ngửa, co gối, nâng hông lên cao. Siết mông và cơ sàn chậu." },
      { type: "hold", duration: 5, label: "Giữ", instruction: "Giữ hông ở vị trí cao, siết chặt cơ mông" },
      { type: "pause", duration: 3, label: "Hạ xuống", instruction: "Hạ hông từ từ, thở ra nhẹ nhàng" },
    ],
    totalDuration: 130,
    reps: 10,
    image: CDN.posture,
    productTip: "Bôi F1 DEPTH FOUNDATION vùng đáy chậu trước khi tập để tăng lưu thông máu",
  },
  {
    id: "deep-squat",
    category: "bodyweight",
    name: "Deep Squat Hold",
    nameVi: "Squat Sâu",
    description: "Mở rộng vùng chậu, tăng cường cơ đùi trong và cải thiện tuần hoàn sinh dục.",
    level: 2,
    depthLabel: "Trung bình",
    steps: [
      { type: "active", duration: 3, label: "Squat xuống", instruction: "Hạ người xuống tư thế squat sâu, giữ lưng thẳng" },
      { type: "hold", duration: 10, label: "Giữ", instruction: "Giữ tư thế squat, siết cơ sàn chậu đồng thời" },
      { type: "pause", duration: 3, label: "Đứng lên", instruction: "Đứng lên từ từ, thở ra" },
    ],
    totalDuration: 128,
    reps: 8,
    image: CDN.positions,
  },
  {
    id: "plank-kegel",
    category: "bodyweight",
    name: "Plank + Kegel",
    nameVi: "Plank Kegel",
    description: "Kết hợp plank với Kegel. Tăng cường cơ lõi toàn diện và kiểm soát cơ sàn chậu.",
    level: 3,
    depthLabel: "Nâng cao",
    steps: [
      { type: "active", duration: 5, label: "Plank", instruction: "Vào tư thế plank, giữ thân thẳng" },
      { type: "squeeze", duration: 5, label: "Siết Kegel", instruction: "Giữ plank + siết cơ sàn chậu đồng thời" },
      { type: "relax", duration: 3, label: "Thả", instruction: "Thả cơ sàn chậu, vẫn giữ plank" },
      { type: "pause", duration: 3, label: "Nghỉ", instruction: "Hạ người, nghỉ ngắn" },
    ],
    totalDuration: 160,
    reps: 10,
    image: CDN.staircase,
  },
];

// All programs combined
const ALL_PROGRAMS: ExerciseProgram[] = [
  ...KEGEL_PROGRAMS,
  ...MEDITATION_PROGRAMS,
  ...BODYWEIGHT_PROGRAMS,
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
  categoryStats: {
    kegel: { sessions: 0, totalTime: 0 },
    meditation: { sessions: 0, totalTime: 0 },
    bodyweight: { sessions: 0, totalTime: 0 },
  },
};

const STORAGE_KEY = "bigmanz_depth_progress";

function loadProgress(): UserProgress {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      // Migrate old data
      if (!parsed.categoryStats) {
        parsed.categoryStats = DEFAULT_PROGRESS.categoryStats;
      }
      return parsed;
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

interface ExerciseContextType {
  programs: ExerciseProgram[];
  kegelPrograms: ExerciseProgram[];
  meditationPrograms: ExerciseProgram[];
  bodyweightPrograms: ExerciseProgram[];
  progress: UserProgress;
  completeSession: (programId: string, duration: number) => void;
  getProgram: (id: string) => ExerciseProgram | undefined;
  isLevelUnlocked: (level: number) => boolean;
  resetProgress: () => void;
  getTodayRecord: () => DayRecord | undefined;
  getProgramsByCategory: (cat: TrainingCategory) => ExerciseProgram[];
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
      const program = ALL_PROGRAMS.find((p) => p.id === programId);
      const category = program?.category || "kegel";

      const existingDay = prev.history.find((d) => d.date === today);
      let newHistory: DayRecord[];

      if (existingDay) {
        newHistory = prev.history.map((d) =>
          d.date === today
            ? {
                ...d,
                programsCompleted: [...d.programsCompleted, programId],
                totalTime: d.totalTime + duration,
                categories: Array.from(new Set([...d.categories, category])),
              }
            : d
        );
      } else {
        newHistory = [
          ...prev.history,
          { date: today, programsCompleted: [programId], totalTime: duration, categories: [category] },
        ];
      }

      // Streak
      let newStreak = prev.currentStreak;
      if (prev.lastTrainingDate !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split("T")[0];
        if (prev.lastTrainingDate === yesterdayStr) {
          newStreak = prev.currentStreak + 1;
        } else {
          newStreak = 1;
        }
      }

      // Unlock next kegel level after 3 sessions
      let newUnlocked = [...prev.unlockedLevels];
      if (program && program.category === "kegel") {
        const sessionsAtLevel = newHistory.reduce(
          (count, day) =>
            count +
            day.programsCompleted.filter((id) => {
              const p = ALL_PROGRAMS.find((pr) => pr.id === id);
              return p && p.category === "kegel" && p.level === program.level;
            }).length,
          0
        );
        if (sessionsAtLevel >= 3 && program.level < 6) {
          const nextLevel = program.level + 1;
          if (!newUnlocked.includes(nextLevel)) {
            newUnlocked.push(nextLevel);
          }
        }
      }

      // Category stats
      const newCategoryStats = { ...prev.categoryStats };
      newCategoryStats[category] = {
        sessions: (newCategoryStats[category]?.sessions || 0) + 1,
        totalTime: (newCategoryStats[category]?.totalTime || 0) + duration,
      };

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
        categoryStats: newCategoryStats,
      };
    });
  }, []);

  const getProgram = useCallback(
    (id: string) => ALL_PROGRAMS.find((p) => p.id === id),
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

  const getProgramsByCategory = useCallback(
    (cat: TrainingCategory) => ALL_PROGRAMS.filter((p) => p.category === cat),
    []
  );

  return (
    <ExerciseContext.Provider
      value={{
        programs: ALL_PROGRAMS,
        kegelPrograms: KEGEL_PROGRAMS,
        meditationPrograms: MEDITATION_PROGRAMS,
        bodyweightPrograms: BODYWEIGHT_PROGRAMS,
        progress,
        completeSession,
        getProgram,
        isLevelUnlocked,
        resetProgress,
        getTodayRecord,
        getProgramsByCategory,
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
