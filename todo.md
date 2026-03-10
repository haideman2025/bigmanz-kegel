# Project TODO

## Auth & Membership System
- [x] Upgrade project to web-db-user (backend + database + OAuth)
- [x] Create AuthGate component with beautiful login prompt
- [x] Wrap protected routes (Home, Training, Programs, Progress, Learn, Shop, Settings) with AuthGate
- [x] Keep Assessment and Assessment Result as public routes (no auth needed)
- [x] Add "Đăng ký miễn phí để bắt đầu" CTA on Assessment Result for unauthenticated users
- [x] Create assessment_results table in database
- [x] Create user_progress table in database
- [x] Add tRPC procedures for assessment save/get
- [x] Add tRPC procedures for progress save/get
- [x] Sync ExerciseContext progress to server (debounced)
- [x] Load server progress on login (merge with local)
- [x] Write vitest tests for auth protection on assessment/progress routes
- [x] Fix Home.tsx useAuth import

## Previous Features (completed)
- [x] Coach App-inspired Assessment quiz (22 screens)
- [x] Gamification with achievements and daily missions
- [x] Settings page
- [x] Visual exercise guides with AI illustrations
- [x] ProgramGuide with step-by-step instructions
- [x] Pre-training guide screen
- [x] Fix training flow (direct to countdown)
- [x] Image Replacement - Eliminate CDN Dependencies (SVG illustrations)

## Customer Journey Touchpoints
- [x] Create Onboarding welcome flow (3-step intro after first login)
- [x] Create PostTrainingCTA (contextual product recommendation after training)
- [x] Create UTM link builder for attribution tracking
- [x] Integrate PostTrainingCTA into Training completion screen
- [x] Integrate Onboarding into Home page for first-time users
- [x] Add share achievement functionality (Web Share API + Facebook fallback)
- [x] Streak milestone celebrations (3/7/14/30 day markers)

## Future
- [ ] Push notifications for daily reminders
- [ ] ManyChat integration for automated follow-up
- [ ] Email drip campaign integration
- [ ] Referral tracking system
- [ ] A/B testing for product recommendations

## Flow Restructure - Quiz First
- [x] New users land on Quiz immediately (no Home page first)
- [x] Quiz → Results with training roadmap (public, no auth needed)
- [x] After results, require registration/login to access full features
- [x] Logged-in users who completed quiz go to Home directly
- [x] Remove Onboarding from Home (quiz replaces it as first experience)

## Bug Fix
- [x] Fix: New users see login prompt instead of quiz when first accessing app

## Logo & SEO Optimization
- [x] Generate BIG MANZ logo for app (dark + light versions)
- [x] Create favicon (16x16, 32x32, 180x180 apple-touch-icon)
- [x] Create Open Graph image (1200x630) for social sharing
- [x] Update index.html with proper meta tags (title, description, keywords)
- [x] Add Open Graph and Twitter Card meta tags
- [x] Add structured data (JSON-LD) for the app
- [x] Update VITE_APP_TITLE and VITE_APP_LOGO (built-in - update via Settings UI)
- [x] Add canonical URL pointing to app.bigmanz.vn
- [x] Add robots.txt and sitemap
- [x] Optimize all page titles and descriptions

## SEO Fixes for / page
- [x] Reduce keywords from 12 to 3-8 focused keywords (now 5)
- [x] Add H1 heading on the home page (sr-only on Assessment)
- [x] Set page title to 30-60 characters via document.title (40 chars)
- [x] Shorten meta description to 50-160 characters (132 chars)

## DEPTH ACADEMY - Learning System
- [x] Database schema: courses, lessons, user_progress, daily_challenges
- [x] tRPC API: course listing, lesson detail, progress tracking, personalization
- [x] Seed data: 5 pillars × 3 courses × 5-14 lessons with Vietnamese content
- [x] Academy home page with 5 pillars and course cards
- [x] Lesson viewer with markdown content, progress tracking
- [ ] Skill tree visualization showing pillar progress
- [ ] Daily challenge system with streak integration
- [x] XP and level progression system
- [ ] Personalization engine based on assessment results
- [x] Integration with existing BottomNav navigation (Learn tab → Academy)
- [ ] Achievement/badge system

## Assessment Data Management
- [x] Audit: check if assessment data syncs from localStorage to DB on registration
- [x] Fix: ensure all quiz answers are saved to cloud DB when user registers (useAssessmentSync hook)
- [x] Build admin dashboard to view/manage all user assessment data (/admin route)
- [x] Show user demographics (age, conditions, goals) in admin view

## Course Illustration Images
- [x] Generate cover images for all 15 courses across 5 pillars
- [x] Upload images to CDN
- [x] Add image URLs to course database records
- [x] Update Academy UI to display course cover images
- [x] Update Course Detail page with hero images

## Lesson Illustration Images (Visual Storytelling)
- [x] Generate hero images for all 23 lessons across 15 courses
- [x] Upload all 23 lesson images to CDN
- [x] Add imageUrl column to academy_lessons table
- [x] Store image URLs in database for each lesson (23/23 updated)
- [x] Update LessonViewer UI with landing-page style hero images

## Inline Visual Storytelling Illustrations
- [x] Extract all lesson content sections and identify key visual moments (91 sections)
- [x] Generate inline illustrations for each section within every lesson (91/91 images)
- [x] Upload all inline images to CDN (91/91 uploaded)
- [x] Embed images into lesson content markdown in database (23/23 lessons updated)
- [x] Update LessonViewer to render inline images beautifully (rounded, shadow, lazy loading)

## Complete All Course Content (82 new lessons needed)
- [x] body-kegel-advanced: 7 lessons (Kegel Nâng Cao)
- [x] body-fitness: 7 lessons (Thể Lực Sinh Lý)
- [x] energy-basics: 4 more lessons (Năng Lượng Tình Dục, has 3/7)
- [x] energy-retention: 7 lessons (Kiểm Soát Xuất Tinh)
- [x] energy-meditation: 7 lessons (Thiền Định & Mindfulness)
- [x] knowledge-anatomy: 5 lessons (Giải Phẫu & Sinh Lý Nam)
- [x] knowledge-skills: 4 more lessons (Kỹ Năng Phòng The, has 3/7)
- [x] knowledge-reproductive: 5 lessons (Sức Khỏe Sinh Sản)
- [x] lifestyle-presence: 4 more lessons (Phong Thái Đàn Ông, has 3/7)
- [x] lifestyle-attraction: 7 lessons (Nghệ Thuật Hấp Dẫn)
- [x] lifestyle-optimize: 7 lessons (Lối Sống Tối Ưu)
- [x] mind-sexual-psychology: 7 lessons (Tâm Lý Tình Dục)
- [x] mind-connection: 7 lessons (Kết Nối Sâu)
- [x] Generate inline illustrations for all new lessons (156 images)
- [x] Upload images and embed into lesson content (78 hero + 78 inline)

## Stretching & Flexibility Feature (JustStretch Integration)
- [x] Database schema: stretching programs, exercises, program days, user assessments, subscriptions
- [x] Seed data: 5 programs × 28 days × 6-10 exercises per day
- [x] tRPC API: stretch assessment, programs, daily sessions, progress tracking
- [x] Stretch Assessment Quiz (14 questions, Vietnamese, personalized)
- [x] Stretch Dashboard with 28-day calendar view
- [x] Exercise Player with timer, instructions, animations
- [x] Stretching Training Session (sequential exercise flow)
- [x] Free 7-day trial system with soft/hard paywall
- [x] Subscription tiers (Tuần 49K / Tháng 149K / Quý 349K / Năm 999K)
- [x] Integration with existing BottomNav (add Stretching tab)
- [x] Progress tracking: flexibility index, streaks, completion
- [ ] Home page integration: show both Kegel + Stretching progress (pending)

## Stretching Exercise Illustrations
- [x] Query all 50 exercises from database
- [x] Generate AI illustrations for each exercise (50 images)
- [x] Upload all images to CDN (50/50)
- [x] Update database imageUrl field for each exercise (50/50)
- [x] Update StretchSession UI to display exercise images

## App Expansion Phase 1: Meditation & Journaling + Routines + Challenges
- [x] Database schema: meditation_programs, meditation_sessions, user_meditation_progress
- [x] Database schema: journal_entries
- [x] Database schema: routine_templates, user_routines, user_routine_logs
- [x] Database schema: challenges, user_challenges, user_challenge_logs
- [x] Database schema: subscription_tiers (age-based pricing), manz_scores
- [x] Seed data: meditation programs + sessions (5 programs × 28 days = 140 sessions)
- [x] Seed data: routine templates (6 templates: morning/evening × 3 age groups)
- [x] Seed data: 21-day challenges (10 challenges across 5 categories)
- [x] Seed data: subscription tiers (STARTER/GROWTH/PRIME/LEGACY)
- [x] tRPC API: meditation procedures (programs, sessions, complete, progress)
- [x] tRPC API: journal procedures (save, list, byDate)
- [x] tRPC API: routine procedures (templates, create, logCompletion, logs)
- [x] tRPC API: challenge procedures (list, join, checkIn, logs)
- [x] tRPC API: subscription tier procedures + MANZ score procedures
- [x] Frontend: MeditationHub page (program browser with category filter)
- [x] Frontend: MeditationProgram page (28-day session list with progress)
- [x] Frontend: MeditationSession page (timer, breathing animation, mood tracking)
- [x] Frontend: Journal page (morning/evening with gratitude, goals, mood)
- [x] Frontend: RoutinesHub page (templates, activate, daily completion)
- [x] Frontend: ChallengesHub page (browse, join, check-in, streak tracking)
- [x] Frontend: Updated Home with Quick Access grid (Thiền, Nhật ký, Thử thách, Routines)
- [ ] Frontend: Age-based pricing/upgrade page (pending)
- [x] Update BottomNav with new navigation structure (Trang chủ, Thân, Tâm, Thử thách, Trí)
- [x] Write vitest tests for all new features (20 tests passing)

## Challenge Detailed Guides + Habit Calendar
- [x] Database: challenge_guides table (day-by-day guide content with images)
- [x] Database: habit_calendar table (user's scheduled habits)
- [x] Seed: detailed Vietnamese guide content for all 10 challenges (overview + 21 days = 220 records)
- [x] Generate: challenge guide illustrations (10 hero images)
- [x] Upload illustrations to CDN (10/10)
- [x] tRPC API: challenge guide procedures (guides, byDay)
- [x] tRPC API: habit calendar procedures (entries, byDate, add, addRecurring, toggle, delete)
- [x] tRPC API: auto-add challenge to calendar when joining
- [x] Frontend: ChallengeDetail page with overview article, daily guides, practice steps, motivation
- [x] Frontend: HabitCalendar page (monthly view, add habits, toggle completion, time slots)
- [x] Update ChallengesHub to link to ChallengeDetail pages with image thumbnails
- [x] Update Home page with Calendar quick access (5-column grid)
- [x] Update BottomNav to include Calendar tab (replaced Trí with Lịch)
- [x] Write vitest tests for challenge guides + habit calendar (11 tests, 69 total passing)

## Stretching Integration into Programs
- [x] Add "Giãn cơ" tab to Programs page (tab Thân) with stretch programs listing

## P0 Critical UX Improvements

### Audio System
- [x] Create enhanced useAudioPlayer hook (Web Audio API: ambient scenes, training cues, voice guidance)
- [x] 5 ambient scenes: ocean, rain, forest, night, whitenoise (procedural audio)
- [x] Integrate audio cues into Kegel Training (squeeze/release beeps, countdown, completion)
- [x] Integrate ambient sounds + singing bowl into Meditation sessions
- [x] Add Vietnamese voice guidance via Web Speech API TTS (Kegel + Meditation)
- [x] Add floating AudioControls component (scene selector, volume, voice toggle)

### Post-Assessment Guided Flow
- [x] Create PersonalizedRoute page with 3-step guided path (THÂN → TÂM → TRÍ)
- [x] Update AssessmentResult CTA to redirect to /my-journey
- [x] Route cards personalized by assessment results (experience level → program)
- [x] localStorage progress tracking + isGuidedFlowComplete() check
- [x] LandingRoute redirects to /my-journey if guided flow not complete

### AI Coach "Anh MANZ"
- [x] tRPC coach.chat mutation with LLM integration (invokeLLM + persona prompt)
- [x] Vietnamese persona: "Anh MANZ" — xưng anh/em, ấm áp, động viên, thực tế
- [x] Floating CoachChat component (bubble + chat drawer + quick prompts)
- [x] Contextual tips via coach.tip query (page-aware, 6 page categories)
- [x] Tip bubble auto-shows after 5s, conversation history (20 msg max)
- [x] Update Home page coach branding: DEPTH COACH™ → ANH MANZ
- [x] Write vitest tests for all 3 improvements (16 tests, 85 total passing)

## Gamification Command Center + Growth Loop System
- [x] Audit: calendar, gamification, challenges, progress systems
- [x] Database: growth_activities, user_xp_levels, badges, user_badges, growth_loops tables
- [x] Database: 30 badges seeded across 6 categories (sessions, streak, pillar, growth, social, milestone)
- [x] Backend: XP award engine (logGrowthActivity with auto-level calculation)
- [x] Backend: Level progression system (sqrt formula, 4-pillar XP tracking)
- [x] Backend: Badge/achievement unlock engine (checkAndUnlockBadges)
- [x] Backend: Growth loop tracking (Learn→Practice→Develop→Repeat cycles per pillar)
- [x] Backend: Unified daily summary API (getUnifiedDailySummary)
- [x] Frontend: Calendar upgraded to 3-tab Command Center (Lịch, Phát triển, Huy hiệu)
- [x] Frontend: Calendar daily view - timeline with activity type icons + XP earned
- [x] Frontend: Growth Loop dashboard - 4 pillar cards with phase progress bars
- [x] Frontend: XP Level widget on Home page (level, streak, 4-pillar progress bars)
- [x] Frontend: Badge catalog with rarity colors and unlock status
- [x] Integrate XP awards into Kegel training completion (+10-50 XP body)
- [x] Integrate XP awards into Meditation completion (+15-40 XP mind)
- [x] Integrate XP awards into Journal entries (+20 XP mind)
- [x] Integrate XP awards into Challenge check-ins (+25 XP discipline)
- [x] Integrate XP awards into Academy lesson completion (+50 XP knowledge)
- [ ] Integrate XP awards into Stretching completion (pending)
- [x] Write vitest tests for gamification engine (16 tests, 101 total passing)

## Challenge Practice Guides Enhancement
- [x] Audit: 9/10 challenges had thin content (54-81 chars avg), only Tắm Lạnh had detail
- [x] Seed: rich Vietnamese daily practice content for 9 challenges (189 days, 3 seed scripts)
- [x] Generate: 12 step-by-step infographic illustrations (cold shower, meditation, exercise, breathing, morning routine, urge surfing, reading method, gratitude journal, social skills, digital detox, no-sugar alternatives, sleep hygiene)
- [x] Upload: all 12 illustrations to CDN + linked to DB (overview + milestone days)
- [x] Upgrade ChallengeDetail UI: overview image with zoom, daily guide thumbnails, enhanced practice steps with animated entry
- [x] Added image zoom/lightbox modal for infographics
- [x] Added week-based accordion navigation with themes (Xây Nền Tảng/Tăng Cường/Bứt Phá)
- [x] Added progress bar for joined challenges
- [x] 0 TypeScript errors

## Duolingo-Style UX Restructuring
### Phase A: Core Systems
- [x] DB: daily_goals, daily_goal_progress tables
- [x] DB: user_streaks, streak_history tables (freeze, best streak, calendar)
- [x] DB: daily_path_nodes table (personalized daily activities)
- [x] DB: weekly_leagues, league_members tables (ranking, promotion/demotion)
- [x] DB: celebration_events table
- [x] Backend: Daily Path generator (7 node types: journal, kegel, meditation, challenge, academy, stretch, evening journal)
- [x] Backend: Daily Goal system (4 levels: casual 5m, regular 10m, serious 15m, intense 20m)
- [x] Backend: Enhanced Streak engine (freeze, calendar heatmap, milestones 7/30/100/365)
- [x] Backend: Weekly League system (bronze/silver/gold/diamond, top 3 promote, bottom 3 demote)
### Phase B: Frontend Restructuring
- [x] DailyPath page (replaces Home as main landing screen)
- [x] Daily Goal progress ring + goal selector
- [x] Streak display with fire icon + freeze counter
- [x] StreakPage with calendar heatmap + milestones + freeze management
- [x] League page with tier banner + leaderboard + promotion/demotion zones
- [ ] Celebration animations (confetti, level-up) - pending
- [ ] Reactivation flow (welcome back after absence) - pending
### Phase C: Navigation
- [x] Restructure BottomNav: Hành trình, Thân, Tâm, Xếp hạng, Hồ sơ
- [x] Update App.tsx routing (DailyPath as /, old Home at /home)
- [x] Write vitest tests (20 tests, 121 total passing)
