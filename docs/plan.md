Here is a Product Requirements Document (PRD) based on the Peblo Full Stack Developer Challenge brief.

---

# Product Requirements Document (PRD)
## Project: Collaborative AI Notes Workspace
## Version: 1.0

---

## 1. Executive Summary

A lightweight, full-stack web application that serves as a collaborative AI-powered notes workspace. Users can create, organize, and manage notes with tags, generate AI summaries and action items, search/filter content, share notes publicly, and view productivity insights. This product demonstrates end-to-end architectural thinking, meaningful AI integration, and cohesive UX.

---

## 2. Goals & Success Criteria

### Business Goals
- Showcase full-stack competency (frontend, backend, database, AI integration).
- Demonstrate product thinking beyond just code (UX, workflows, insights).
- Provide a testable, runnable application that can be evaluated locally.

### User Goals
- Securely manage personal notes with automatic saving.
- Reduce information overload via AI-generated summaries and action items.
- Find notes quickly via search, tags, and filters.
- Share specific notes externally without requiring login for viewers.
- Understand personal productivity through simple dashboards.

### Success Metrics (Evaluation Criteria)
- All 6 core requirements are fully functional.
- AI features (summary, action items, title suggestion) are useful, not gimmicky.
- App runs from a clean clone with clear setup instructions.
- No credentials or secrets are committed.
- (Optional) Real-time collaboration or polish features are present.

---

## 3. User Personas

| Persona | Goal |
|---------|------|
| **John (Individual User)** | Take meeting notes, tag them by project, get action items, share summaries with non-users. |
| **Evaluator (Peblo)** | Clone, configure, run, and verify all features in ≤15 minutes. Assess code quality and architecture. |

---

## 4. Functional Requirements

### 4.1 Authentication (Priority: High)
| ID | Requirement |
|----|--------------|
| AUTH-01 | User can sign up with email and password. |
| AUTH-02 | User can log in with existing credentials. |
| AUTH-03 | Session persists across page reloads (JWT refresh or cookie-based). |
| AUTH-04 | Routes like `/dashboard`, `/notes/*`, `/share/*` are protected (except public share view). |
| AUTH-05 | Passwords are hashed (bcrypt or equivalent). |

### 4.2 Notes Workspace (Priority: High)
| ID | Requirement |
|----|--------------|
| NOTE-01 | User can create a new note with title and content. |
| NOTE-02 | User can edit existing notes; changes auto-save (debounced, e.g., 1s after typing stops). |
| NOTE-03 | User can add/remove tags (free text or predefined) to any note. |
| NOTE-04 | User can organize notes into categories (optional – if implemented, keep simple like "Work"/"Personal"). |
| NOTE-05 | User can archive a note (archived notes hidden from main list but searchable/filterable). |

### 4.3 AI Integration (Priority: High)
| ID | Requirement |
|----|--------------|
| AI-01 | System can generate a **concise summary** of a note’s content (triggered via button). |
| AI-02 | System can extract **action items** (bullet list) from the note content. |
| AI-03 | System can suggest a **title** based on raw content (shown as a suggestion, not auto-renamed). |
| AI-04 | AI calls are asynchronous (loading state, error handling, no UI blocking). |
| AI-05 | AI provider choice is flexible (OpenAI, Gemini, Anthropic – key configured via env). |

### 4.4 Search & Filtering (Priority: Medium)
| ID | Requirement |
|----|--------------|
| SEARCH-01 | User can search notes by **keyword** (title + content). |
| SEARCH-02 | User can filter notes by **tag** (multi-select or dropdown). |
| SEARCH-03 | User can sort notes by **most recently updated** (default) or oldest. |
| SEARCH-04 | Search/filter updates results instantly or with debounced input. |

### 4.5 Public Share Page (Priority: Medium)
| ID | Requirement |
|----|--------------|
| SHARE-01 | User can generate a **unique public share link** for any note. |
| SHARE-02 | Shared link is accessible **without login** (read-only view). |
| SHARE-03 | Public page displays note title, content, and last updated time (no edit controls). |
| SHARE-04 | User can revoke/regenerate share link (optional but recommended). |
| SHARE-05 | Private notes are never accessible via guessable IDs (use UUIDs or unguessable tokens). |

### 4.6 Productivity Insights (Priority: Medium)
| ID | Requirement |
|----|--------------|
| INSIGHT-01 | Dashboard shows: **total notes count** (active, not archived). |
| INSIGHT-02 | Dashboard shows: **recently edited notes** (last 5, with timestamps). |
| INSIGHT-03 | Dashboard shows: **most-used tags** (top 5, with counts). |
| INSIGHT-04 | Dashboard shows: **AI usage stats** (e.g., total summaries generated, action items extracted). |
| INSIGHT-05 | Dashboard shows: **weekly activity summary** (notes created/edited in last 7 days, simple chart or list). |

---

## 5. Non-Functional Requirements

| Area | Requirement |
|------|--------------|
| Performance | Search returns results in <300ms for up to 100 notes (local or indexed DB). AI generation shows loading indicator (<5s typical). |
| Security | Passwords hashed, JWT tokens with expiration, no API keys exposed. Share links are unguessable (UUID v4). |
| Usability | Clean, responsive layout (works on desktop + tablet). No hard refresh needed for updates (optimistic UI preferred). |
| Compatibility | Modern browsers (Chrome, Firefox, Safari last 2 versions). |
| Code Quality | Clear separation of concerns (frontend/backend). No massive monolithic files. Comments on complex logic. |
| Documentation | README includes: stack choice, setup steps, env vars, how to run both servers, how to test (if tests exist). |

---

## 6. Technical Specifications (Suggested)

### Architecture
- **Frontend**: React (with hooks) or Next.js. State management: Context + local state or Zustand.
- **Backend**: Node.js + Express or Python + FastAPI.
- **Database**: PostgreSQL (for relational integrity) or SQLite (for simplicity). Include a schema with at least: `users`, `notes`, `tags`, `note_tags` (junction), `share_links`.
- **AI Provider**: OpenAI GPT-3.5-turbo or Google Gemini 1.5 Flash (low cost).

### API Endpoints (REST)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Create user |
| POST | `/api/auth/login` | Return JWT |
| GET | `/api/notes` | Get user's notes (filtered by ?tag= , ?search= , ?archived=true) |
| POST | `/api/notes` | Create note |
| PATCH | `/api/notes/:id` | Update note (title, content, tags, archived) |
| POST | `/api/notes/:id/summary` | Trigger AI summary (store or return directly) |
| POST | `/api/notes/:id/action-items` | Trigger AI action items |
| POST | `/api/notes/:id/suggest-title` | AI title suggestion |
| POST | `/api/notes/:id/share` | Generate share token, return public URL |
| GET | `/api/public/:shareToken` | Get note content (no auth) |
| GET | `/api/insights` | Return dashboard stats (total notes, recent edits, top tags, AI usage, weekly activity) |

### Database Schema (Example)
```sql
users (
  id UUID PRIMARY KEY,
  email TEXT UNIQUE,
  password_hash TEXT,
  created_at TIMESTAMP
);

notes (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  title TEXT,
  content TEXT,
  archived BOOLEAN DEFAULT false,
  updated_at TIMESTAMP,
  created_at TIMESTAMP
);

tags (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  name TEXT
);

note_tags (
  note_id UUID REFERENCES notes(id),
  tag_id UUID REFERENCES tags(id)
);

share_links (
  id UUID PRIMARY KEY,
  note_id UUID REFERENCES notes(id),
  token TEXT UNIQUE,
  created_at TIMESTAMP
);

ai_usage (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  action_type TEXT, -- 'summary', 'action_items', 'title_suggestion'
  created_at TIMESTAMP
);
```

---

## 7. UX / Frontend Requirements (High-Level)

| Page | Components |
|------|------------|
| Login/Signup | Form, validation, toggle between modes, redirect to dashboard after auth. |
| Dashboard (Main Workspace) | Sidebar (tags list + filters), main panel (note list + search bar), editor area (title + rich textarea), "AI Actions" buttons. Auto-save indicator. |
| AI Panel | Buttons for "Summarize", "Extract Actions", "Suggest Title". Loading spinners. Output displayed below editor or in a modal. |
| Share Modal | Button "Generate public link", display link with copy button. Option to revoke. |
| Insights Page | Cards for metrics, simple bar/line chart for weekly activity (using Chart.js or similar). |
| Public View | Minimal header, note title + content, no edit controls, no login required. |

---

## 8. Edge Cases & Error Handling

| Scenario | Handling |
|----------|----------|
| AI API key invalid or rate-limited | Show friendly error: "AI service temporarily unavailable. Try again later." |
| Note content empty when AI called | Return: "Add some content to generate summary/actions." |
| Duplicate tag names | Normalize to lowercase/trim; prevent duplicates per user. |
| Share link for deleted/archived note | Return 404 or "Note not found" on public page. |
| JWT expired | Redirect to login with "Session expired" message. |
| Concurrent edit (if realtime not implemented) | Last-write-wins (acceptable for this challenge). |

---

## 9. Submission & Deliverables (from brief)

| Item | Location |
|------|----------|
| GitHub repository | Public link |
| README (setup, architecture, env example) | Root of repo |
| `.env.example` file | Root of repo |
| Demo video (5–10 min) | YouTube or Loom (unlisted) |
| Sample outputs (API responses, DB schema screenshot, AI summary examples) | In `/samples` folder or embedded in README |

---

## 10. Optional Nice-to-Haves (For Extra Credit)

| Feature | Why it stands out |
|---------|------------------|
| Markdown preview in editor | Better writing experience |
| Optimistic UI updates | Feels faster (e.g., note creation appears before API response) |
| Keyboard shortcuts | Power-user friendly (e.g., `Ctrl+S` to save, `Cmd+K` for search) |
| Dark mode toggle | Visual polish |
| Deployed version (Vercel + Render/Fly.io) | Shows ability to ship to production |
| Basic automated tests (unit for AI parsing, e2e for login flow) | Confidence in code quality |

---

## 11. Assumptions & Open Questions

- **Assumption**: AI summaries are generated on-demand (not auto-saved to DB unless user explicitly saves).
- **Assumption**: Real-time collaboration is *not* required unless the candidate chooses to implement it.
- **Question**: Should tags be global to user or per note? → **Per note** (junction table approach).
- **Question**: Does the AI need to remember past summaries? → No, stateless per request is fine.

---

## 12. Approval

This PRD is derived directly from the Peblo Full Stack Developer Challenge document. No further approval required for the challenge context. The candidate should implement based on this PRD.

---

**Document prepared for:** Peblo (Full Stack Developer Challenge)  
**Date:** 2026-05-14