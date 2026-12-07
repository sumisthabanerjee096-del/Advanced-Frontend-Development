# Assignment 13 — Student Attendance Management System

## Redux Toolkit requirements implemented
- `configureStore`, multiple `createSlice` reducers, `useDispatch`, `useSelector`.
- Student CRUD with student ID, name, department, semester, section and email.
- Search by ID/name and filters by department, semester and section.
- Attendance selection by date, subject, semester and section.
- Status values: Present (P), Absent (A), Internship Placed (PL), Official Engagement (E).
- Duplicate prevention for student + subject + date; attendance updates.
- Derived totals, student attendance percentages, configurable low-attendance threshold.
- Memoized selectors and Recharts visualizations.
- Daily/monthly report filters and CSV export.
- Local persistence, middleware action logger, async demo thunk, reducer tests.

## Run
1. Extract the ZIP and open the folder in VS Code.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open the local URL shown by Vite.

This is a front-end learning project. Data is persisted in the current browser's localStorage; no external database is configured.
