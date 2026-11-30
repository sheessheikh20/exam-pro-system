# Project Report: ExamPro — Examination Management System

**Project:** ExamPro Examination Management System  
**Domain:** Education & Examination Administration  

---

## 1. Objective
The objective of **ExamPro** is to build a clean, responsive, frontend-only examination management portal that unifies exam scheduling, subject management, hall ticket generation, online MCQ testing, answer sheet evaluation, merit list computation, and printable marksheets without requiring a backend database.

---

## 2. Technologies Used
- **HTML5:** Semantic structure with custom inline SVG crest logo, favicon, and navigation icons.
- **CSS3:** Custom properties for the `#DC2626` / `#FFFFFF` / `#FEE2E2` palette, Flexbox & CSS Grid, responsive media queries, Dark Mode, and `@media print` layouts for Hall Tickets, Marksheets, and Reports.
- **JavaScript (ES6+):** Client-side state management, `localStorage` persistence, timed online MCQ simulator, merit rank calculation, Blob-based CSV/JSON exports, and simulated authentication.

---

## 3. Key Features Implemented
- **Interactive Dashboard:** Sparkline KPI cards, subject-wise average performance chart, clickable result grade donut chart, upcoming exams, and tabbed bulletins/toppers.
- **Scheduling & Conflict Prevention:** Prevents double-booking the same examination hall on the same date and time slot.
- **Hall Tickets & Marksheets:** Dynamic, print-ready candidate admit cards and official Statements of Marks.
- **Online Exam Simulator:** Real-time countdown timer, question status pills, and instant auto-grading.
- **Result & Merit Processing:** Automatic percentage, grade (`A+`–`F`), Pass/Fail, and merit rank computation.

---

## 4. Learning Outcomes
- Designing a multi-module SPA in Vanilla JavaScript with relational client-side data (students, subjects, exams, and answer sheets).
- Implementing print-optimized CSS layouts (`@media print`) for formal academic documents.
- Building interactive timers, SVG data visualizations, and accessible modal workflows.

---

## 5. Challenges & Solutions
- **Hall & Slot Scheduling Conflicts:** Ensured `hasHallConflict()` checks date, slot, and hall case-insensitively before saving any exam schedule.
- **Consistent Result & Merit Calculation:** Centralized `computeAllResults()` so dashboard pass rates, grade donut charts, merit ranks, and individual marksheets always stay synchronized whenever an answer sheet is evaluated.
