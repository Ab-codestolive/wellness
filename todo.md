# Wellness App TODO

## Phase 2: Design System & Database Schema

- [x] Define premium color palette and typography system
- [x] Create global CSS variables and Tailwind theme configuration
- [x] Design database schema (users, moods, sessions, wellness_topics, session_history, admin_stats)
- [x] Generate and apply database migrations
- [x] Set up database query helpers in server/db.ts

## Phase 3: Backend API Routes

- [x] Create mood tracking endpoints (create, get history, get trends)
- [x] Create AI session generation endpoint (with LLM integration)
- [x] Create session history endpoints (save, retrieve, list)
- [x] Create wellness topics/library endpoints
- [x] Create user profile endpoints (get, update preferences)
- [ ] Create proactive session suggestion endpoint
- [ ] Create admin statistics endpoints (anonymized)
- [x] Add proper error handling and validation

## Phase 4: Frontend Authentication & Dashboard

- [x] Update Home.tsx with landing page or redirect logic
- [x] Create Login page with OAuth flow
- [ ] Create Dashboard layout with sidebar navigation
- [ ] Create Protected route wrapper
- [x] Implement logout functionality
- [x] Add user profile display in dashboard header

## Phase 5: Mood Check-in & AI Sessions

- [x] Create MoodCheckIn component (emoji + scale input)
- [ ] Create AI Session player/viewer component
- [x] Implement mood submission flow
- [x] Integrate LLM-based session generation
- [ ] Add session streaming/display logic
- [ ] Create session completion tracking

## Phase 6: Wellness Dashboard

- [x] Create mood trends chart component
- [x] Create session streak counter
- [x] Create session history list
- [x] Create progress visualization
- [ ] Add filters and date range selection
- [x] Implement data aggregation for charts

## Phase 7: Dual-Language Support

- [x] Create i18n translation system (English & Amharic)
- [x] Translate all UI strings to Amharic (አማርኛ)
- [x] Create language toggle component
- [ ] Persist language preference to database
- [ ] Test RTL support for Amharic
- [x] Ensure all components respect language context

## Phase 8: Admin Panel

- [ ] Create admin-only route protection
- [ ] Build admin dashboard layout
- [ ] Implement anonymized usage statistics display
- [ ] Create active users metric
- [ ] Create sessions completed metric
- [ ] Create mood trends visualization (anonymized)
- [ ] Add date range filtering for stats

## Phase 9: UI/UX Polish

- [ ] Add smooth page transitions
- [ ] Implement micro-interactions (button feedback, hover states)
- [ ] Add loading states and skeletons
- [ ] Implement empty states
- [ ] Add toast notifications
- [ ] Refine spacing and alignment
- [ ] Optimize animations for performance
- [ ] Test responsive design on mobile

## Phase 10: Testing & Delivery

- [ ] Write vitest tests for critical flows
- [ ] Test authentication flow
- [ ] Test mood check-in submission
- [ ] Test AI session generation
- [ ] Test language switching
- [ ] Test admin panel access control
- [ ] Create final checkpoint
- [ ] Deliver project to user
