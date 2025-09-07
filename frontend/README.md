# AI Interview Simulator — Frontend (Vite + React + Mantine)

A modern, responsive frontend that connects to your provided MockAI backend.

## Tech
- Vite + React (JavaScript)
- Mantine UI (accessibility-first components, dark mode)
- React Router v6
- Zustand for auth state
- Axios for API calls
- Mantine Notifications & Skeletons
- Tiptap-based Rich Text Editor (copy/paste disabled)

## Setup
1. **Backend**: Start your backend at `http://localhost:5000` (or set `VITE_API_URL`).
2. **Install deps**:
   ```bash
   npm i
   ```
3. **Run dev server**:
   ```bash
   npm run dev
   ```
4. (Optional) Set API base URL:
   - Create `.env` with `VITE_API_URL=http://localhost:5000`

## Auth flows
- **Signup** → POST `/api/auth/register` → saves & returns JWT.
- **Login** → POST `/api/auth/login` → returns JWT.
- Token stored in Zustand (persisted) and attached as `Authorization: Bearer <token>`.

## Interview flows
- **Generate questions** → POST `/api/ai/generate-questions` with `{ topic, difficulty }`.
  - Returns `{ questions: string[] }`.
- **Evaluate** → POST `/api/ai/evaluate` with `{ userId, topic, difficulty, questions, answers, email }`.
  - Returns `{ success: true, interview }` where `interview` matches backend model.

## Notes
- The backend token includes only `id`, so profile info is taken from form inputs (email/name) for UI.
- Analysis page consumes the `interview` returned by evaluation (no separate fetch route in backend).
- Rich text editor explicitly blocks copy/cut/paste and disables text selection via CSS on the editor wrapper.
- Mobile-first responsive pages; dark mode toggle in header.

## Structure
```text
src/
  components/
    AppHeader.jsx
    ProtectedRoute.jsx
    RichAnswerEditor.jsx
  pages/
    Home.jsx
    auth/
      Login.jsx
      Signup.jsx
    interview/
      TakeInterview.jsx
      Test.jsx
      Analysis.jsx
  services/
    api.js
  store/
    auth.js
  App.jsx
  main.jsx
  styles.css
```
