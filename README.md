# ExamPro — Examination Management System

A modern, responsive, frontend-only **Examination Management System** built with HTML5, CSS3, and Vanilla JavaScript.

### Live Deployments
- **Vercel (Primary):** https://exam-pro-system.vercel.app
- **GitHub Pages (Mirror):** https://sheessheikh20.github.io/exam-pro-system/

---

## Project Overview

**ExamPro** streamlines examination scheduling, subject cataloging, hall ticket generation, online MCQ exam simulation, answer sheet evaluation, result & merit processing, official student marksheets, and CSV/PDF/JSON reporting using `localStorage` persistence (no backend database required).

### Color Palette & Design
- **Primary Red:** `#DC2626`
- **Surface White:** `#FFFFFF`
- **Light Red Accent:** `#FEE2E2`
- **Theme:** Light & Dark Mode toggle (persisted in `localStorage`)

---

## Implemented Modules & Features

1. **Dashboard** — Live KPI cards (Scheduled Exams, Active Subjects, Answer Sheets, Pass Rate), Subject Performance bar chart, Result Distribution donut chart, Upcoming Exams table, and tabbed Exam Bulletins / Toppers widget.
2. **Exam Scheduling** — Create, edit, and delete exam schedules with hall/slot conflict detection.
3. **Subject Management** — Manage subjects, codes, credits, max marks, and pass marks.
4. **Hall Ticket Generation** — Generate and print verified candidate admit cards with exam timetable and seat numbers.
5. **Simulated Online Exam** — Interactive 5-minute timed MCQ exam simulator with question navigator and instant auto-grading.
6. **Answer Sheet Management** — Log and evaluate answer sheets (`Evaluated`, `Pending`, `Revaluation`).
7. **Result Processing & Merit List** — Auto-compute totals, percentages, grades (`A+` to `F`), Pass/Fail status, and Merit Ranks.
8. **Student Marksheet** — Printable official Statement of Marks per student.
9. **Reports & Exports** — Export Result, Schedule, Subject, and Answer Sheet reports to **CSV**, **Print/PDF**, or **JSON Backup/Restore**.
10. **Authentication & Dark Mode** — Simulated Login/Register modal (`controller@exampro.edu` / `exam123`) and Dark Mode toggle.

---

## Project Structure

```text
exam-pro-system/
├── index.html          # Semantic HTML5 layout & all module sections/modals
├── style.css           # Responsive CSS3 styling, #DC2626 palette, dark mode, print styles
├── script.js           # JavaScript data store, CRUD, exam simulator, localStorage, CSV export
├── README.md           # Project documentation & live links
└── PROJECT_REPORT.md   # 1-2 page project report
```
