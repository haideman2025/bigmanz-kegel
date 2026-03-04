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
