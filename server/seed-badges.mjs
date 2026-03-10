/**
 * Seed badges for the unified gamification system.
 * 30 badges across 6 categories with progressive rarity.
 */
import mysql from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();

const conn = await mysql.createConnection(process.env.DATABASE_URL);

const badges = [
  // === STREAK BADGES ===
  { badgeId: "streak_3", titleVi: "Khởi Đầu", descriptionVi: "Duy trì streak 3 ngày liên tiếp", icon: "Flame", color: "#f97316", category: "streak", requirement: { type: "streak", value: 3 }, xpReward: 30, rarity: "common" },
  { badgeId: "streak_7", titleVi: "Chiến Binh Tuần", descriptionVi: "Duy trì streak 7 ngày liên tiếp", icon: "Flame", color: "#ef4444", category: "streak", requirement: { type: "streak", value: 7 }, xpReward: 70, rarity: "common" },
  { badgeId: "streak_14", titleVi: "Bền Bỉ", descriptionVi: "Duy trì streak 14 ngày liên tiếp", icon: "Flame", color: "#dc2626", category: "streak", requirement: { type: "streak", value: 14 }, xpReward: 150, rarity: "rare" },
  { badgeId: "streak_30", titleVi: "Không Gì Cản Nổi", descriptionVi: "Duy trì streak 30 ngày liên tiếp", icon: "Trophy", color: "#b91c1c", category: "streak", requirement: { type: "streak", value: 30 }, xpReward: 300, rarity: "epic" },
  { badgeId: "streak_100", titleVi: "Huyền Thoại", descriptionVi: "Duy trì streak 100 ngày liên tiếp", icon: "Crown", color: "#fbbf24", category: "streak", requirement: { type: "streak", value: 100 }, xpReward: 1000, rarity: "legendary" },

  // === SESSION BADGES ===
  { badgeId: "sessions_1", titleVi: "Bước Đầu Tiên", descriptionVi: "Hoàn thành phiên tập đầu tiên", icon: "Zap", color: "#06b6d4", category: "sessions", requirement: { type: "total_sessions", value: 1 }, xpReward: 20, rarity: "common" },
  { badgeId: "sessions_10", titleVi: "Người Kiên Trì", descriptionVi: "Hoàn thành 10 phiên tập", icon: "Target", color: "#0891b2", category: "sessions", requirement: { type: "total_sessions", value: 10 }, xpReward: 50, rarity: "common" },
  { badgeId: "sessions_50", titleVi: "Chiến Binh", descriptionVi: "Hoàn thành 50 phiên tập", icon: "Shield", color: "#0e7490", category: "sessions", requirement: { type: "total_sessions", value: 50 }, xpReward: 200, rarity: "rare" },
  { badgeId: "sessions_100", titleVi: "Bậc Thầy", descriptionVi: "Hoàn thành 100 phiên tập", icon: "Award", color: "#155e75", category: "sessions", requirement: { type: "total_sessions", value: 100 }, xpReward: 500, rarity: "epic" },
  { badgeId: "sessions_500", titleVi: "Đại Sư", descriptionVi: "Hoàn thành 500 phiên tập", icon: "Star", color: "#fbbf24", category: "sessions", requirement: { type: "total_sessions", value: 500 }, xpReward: 2000, rarity: "legendary" },

  // === PILLAR BADGES ===
  { badgeId: "body_100xp", titleVi: "Nền Tảng Thể Chất", descriptionVi: "Đạt 100 XP pillar Thân", icon: "Dumbbell", color: "#22c55e", category: "pillar", requirement: { type: "pillar_xp", pillar: "body", value: 100 }, xpReward: 30, rarity: "common" },
  { badgeId: "body_500xp", titleVi: "Thể Lực Vững Vàng", descriptionVi: "Đạt 500 XP pillar Thân", icon: "Dumbbell", color: "#16a34a", category: "pillar", requirement: { type: "pillar_xp", pillar: "body", value: 500 }, xpReward: 100, rarity: "rare" },
  { badgeId: "mind_100xp", titleVi: "Tâm An", descriptionVi: "Đạt 100 XP pillar Tâm", icon: "Brain", color: "#a855f7", category: "pillar", requirement: { type: "pillar_xp", pillar: "mind", value: 100 }, xpReward: 30, rarity: "common" },
  { badgeId: "mind_500xp", titleVi: "Tâm Tĩnh", descriptionVi: "Đạt 500 XP pillar Tâm", icon: "Brain", color: "#9333ea", category: "pillar", requirement: { type: "pillar_xp", pillar: "mind", value: 500 }, xpReward: 100, rarity: "rare" },
  { badgeId: "knowledge_100xp", titleVi: "Học Trò Chăm Chỉ", descriptionVi: "Đạt 100 XP pillar Trí", icon: "BookOpen", color: "#3b82f6", category: "pillar", requirement: { type: "pillar_xp", pillar: "knowledge", value: 100 }, xpReward: 30, rarity: "common" },
  { badgeId: "knowledge_500xp", titleVi: "Trí Tuệ Sáng Suốt", descriptionVi: "Đạt 500 XP pillar Trí", icon: "BookOpen", color: "#2563eb", category: "pillar", requirement: { type: "pillar_xp", pillar: "knowledge", value: 500 }, xpReward: 100, rarity: "rare" },
  { badgeId: "discipline_100xp", titleVi: "Kỷ Luật Sắt", descriptionVi: "Đạt 100 XP pillar Kỷ luật", icon: "Shield", color: "#f59e0b", category: "pillar", requirement: { type: "pillar_xp", pillar: "discipline", value: 100 }, xpReward: 30, rarity: "common" },
  { badgeId: "discipline_500xp", titleVi: "Ý Chí Thép", descriptionVi: "Đạt 500 XP pillar Kỷ luật", icon: "Shield", color: "#d97706", category: "pillar", requirement: { type: "pillar_xp", pillar: "discipline", value: 500 }, xpReward: 100, rarity: "rare" },
  { badgeId: "balanced_100", titleVi: "Cân Bằng", descriptionVi: "Đạt 100 XP ở cả 4 pillar", icon: "Compass", color: "#14b8a6", category: "pillar", requirement: { type: "all_pillars_xp", value: 100 }, xpReward: 200, rarity: "epic" },

  // === CHALLENGE BADGES ===
  { badgeId: "challenge_first", titleVi: "Người Dám Thử", descriptionVi: "Hoàn thành thử thách 21 ngày đầu tiên", icon: "Flag", color: "#ec4899", category: "challenge", requirement: { type: "challenges_completed", value: 1 }, xpReward: 200, rarity: "rare" },
  { badgeId: "challenge_3", titleVi: "Kẻ Chinh Phục", descriptionVi: "Hoàn thành 3 thử thách 21 ngày", icon: "Mountain", color: "#be185d", category: "challenge", requirement: { type: "challenges_completed", value: 3 }, xpReward: 500, rarity: "epic" },
  { badgeId: "challenge_all", titleVi: "Bất Khả Chiến Bại", descriptionVi: "Hoàn thành tất cả 10 thử thách", icon: "Crown", color: "#fbbf24", category: "challenge", requirement: { type: "challenges_completed", value: 10 }, xpReward: 2000, rarity: "legendary" },

  // === GROWTH LOOP BADGES ===
  { badgeId: "loop_first", titleVi: "Vòng Lặp Đầu Tiên", descriptionVi: "Hoàn thành 1 vòng lặp phát triển", icon: "RefreshCw", color: "#06b6d4", category: "loop", requirement: { type: "loops_completed", value: 1 }, xpReward: 150, rarity: "rare" },
  { badgeId: "loop_5", titleVi: "Xoáy Trôn Ốc", descriptionVi: "Hoàn thành 5 vòng lặp phát triển", icon: "RefreshCw", color: "#0891b2", category: "loop", requirement: { type: "loops_completed", value: 5 }, xpReward: 500, rarity: "epic" },
  { badgeId: "loop_all_pillars", titleVi: "Toàn Diện", descriptionVi: "Hoàn thành vòng lặp ở cả 4 pillar", icon: "Infinity", color: "#fbbf24", category: "loop", requirement: { type: "loops_all_pillars", value: 1 }, xpReward: 1000, rarity: "legendary" },

  // === SPECIAL BADGES ===
  { badgeId: "early_bird", titleVi: "Chim Sớm", descriptionVi: "Tập trước 6h sáng", icon: "Sunrise", color: "#fb923c", category: "special", requirement: { type: "early_session", value: 1 }, xpReward: 50, rarity: "rare" },
  { badgeId: "night_owl", titleVi: "Cú Đêm", descriptionVi: "Tập sau 22h tối", icon: "Moon", color: "#6366f1", category: "special", requirement: { type: "night_session", value: 1 }, xpReward: 50, rarity: "rare" },
  { badgeId: "journal_30", titleVi: "Nhà Văn", descriptionVi: "Viết nhật ký 30 ngày", icon: "PenTool", color: "#f59e0b", category: "special", requirement: { type: "journal_days", value: 30 }, xpReward: 300, rarity: "epic" },
  { badgeId: "all_features", titleVi: "Người Đa Năng", descriptionVi: "Sử dụng tất cả tính năng trong 1 ngày", icon: "Layers", color: "#8b5cf6", category: "special", requirement: { type: "all_features_day", value: 1 }, xpReward: 200, rarity: "epic" },
  { badgeId: "level_10", titleVi: "Cấp 10", descriptionVi: "Đạt Level 10", icon: "TrendingUp", color: "#fbbf24", category: "special", requirement: { type: "level", value: 10 }, xpReward: 500, rarity: "epic" },
];

// Clear existing badges
await conn.execute("DELETE FROM badges");

for (const b of badges) {
  await conn.execute(
    `INSERT INTO badges (badgeId, titleVi, descriptionVi, icon, color, category, requirement, xpReward, rarity)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [b.badgeId, b.titleVi, b.descriptionVi, b.icon, b.color, b.category, JSON.stringify(b.requirement), b.xpReward, b.rarity]
  );
}

console.log(`Seeded ${badges.length} badges`);
await conn.end();
