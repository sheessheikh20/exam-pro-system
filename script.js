/**
 * ExamPro — Examination Management System
 * Frontend-only SPA using JavaScript arrays/objects + localStorage persistence.
 */

const STORAGE_KEY = "exampro_data_v1";
const THEME_KEY = "exampro_theme";

let examTimerHandle = null;
let examSort = { key: "id", asc: true };
let onlineExamState = { active: false, subjectId: 1, currentIdx: 0, answers: {}, secondsLeft: 300, submitted: false };

function getDefaultData() {
  return {
    examSession: "End-Sem Dec 2026",
    subjects: [
      { id: 1, code: "CS301", name: "Data Structures & Algorithms", department: "Computer Science", max_marks: 100, pass_marks: 40, credits: 4 },
      { id: 2, code: "CS302", name: "Database Management Systems", department: "Computer Science", max_marks: 100, pass_marks: 40, credits: 4 },
      { id: 3, code: "CS305", name: "Operating Systems", department: "Computer Science", max_marks: 100, pass_marks: 40, credits: 4 },
      { id: 4, code: "EC204", name: "Digital Signal Processing", department: "Electronics & Comm", max_marks: 100, pass_marks: 40, credits: 3 },
      { id: 5, code: "BA301", name: "Business Analytics", department: "Business Admin", max_marks: 100, pass_marks: 40, credits: 3 },
      { id: 6, code: "ME202", name: "Thermodynamics", department: "Mechanical Engg", max_marks: 100, pass_marks: 40, credits: 4 }
    ],
    exams: [
      { id: 1, title: "End-Sem Theory", subject_id: 1, date: "2026-12-15", slot: "09:30 AM - 12:30 PM", hall: "Hall A-101", invigilator: "Dr. Arvind Kumar", status: "Scheduled" },
      { id: 2, title: "End-Sem Theory", subject_id: 2, date: "2026-12-17", slot: "09:30 AM - 12:30 PM", hall: "Hall A-102", invigilator: "Prof. Neha Gupta", status: "Scheduled" },
      { id: 3, title: "End-Sem Theory", subject_id: 3, date: "2026-12-19", slot: "02:00 PM - 05:00 PM", hall: "Hall B-201", invigilator: "Dr. Meena Iyer", status: "Scheduled" },
      { id: 4, title: "Mid-Sem Assessment", subject_id: 4, date: "2026-12-10", slot: "09:30 AM - 11:30 AM", hall: "Hall C-105", invigilator: "Dr. Rajesh Verma", status: "Completed" },
      { id: 5, title: "Practical Viva", subject_id: 5, date: "2026-12-12", slot: "10:00 AM - 01:00 PM", hall: "Lab-3", invigilator: "Dr. Ananya Rao", status: "Ongoing" }
    ],
    students: [
      { id: 1, roll_no: "2026CS001", name: "Aarav Patel", department: "Computer Science", semester: "5th Sem", seat_no: "A-12" },
      { id: 2, roll_no: "2026CS002", name: "Priya Nair", department: "Computer Science", semester: "5th Sem", seat_no: "A-13" },
      { id: 3, roll_no: "2026CS003", name: "John Smith", department: "Computer Science", semester: "5th Sem", seat_no: "A-14" },
      { id: 4, roll_no: "2026BA004", name: "Sarah Johnson", department: "Business Admin", semester: "3rd Sem", seat_no: "B-08" },
      { id: 5, roll_no: "2026EC005", name: "Divya Krishnan", department: "Electronics & Comm", semester: "5th Sem", seat_no: "C-04" },
      { id: 6, roll_no: "2026ME006", name: "Rohan Mehta", department: "Mechanical Engg", semester: "3rd Sem", seat_no: "D-19" }
    ],
    answerSheets: [
      { id: 101, student_id: 1, subject_id: 1, marks: 91, evaluator: "Dr. Arvind Kumar", status: "Evaluated" },
      { id: 102, student_id: 1, subject_id: 2, marks: 88, evaluator: "Prof. Neha Gupta", status: "Evaluated" },
      { id: 103, student_id: 1, subject_id: 3, marks: 86, evaluator: "Dr. Meena Iyer", status: "Evaluated" },
      { id: 104, student_id: 2, subject_id: 1, marks: 95, evaluator: "Dr. Arvind Kumar", status: "Evaluated" },
      { id: 105, student_id: 2, subject_id: 2, marks: 93, evaluator: "Prof. Neha Gupta", status: "Evaluated" },
      { id: 106, student_id: 2, subject_id: 3, marks: 90, evaluator: "Dr. Meena Iyer", status: "Evaluated" },
      { id: 107, student_id: 3, subject_id: 1, marks: 74, evaluator: "Dr. Arvind Kumar", status: "Evaluated" },
      { id: 108, student_id: 3, subject_id: 2, marks: 78, evaluator: "Prof. Neha Gupta", status: "Evaluated" },
      { id: 109, student_id: 3, subject_id: 3, marks: 72, evaluator: "Dr. Meena Iyer", status: "Pending" },
      { id: 110, student_id: 4, subject_id: 5, marks: 82, evaluator: "Dr. Ananya Rao", status: "Evaluated" },
      { id: 111, student_id: 5, subject_id: 4, marks: 68, evaluator: "Dr. Rajesh Verma", status: "Evaluated" },
      { id: 112, student_id: 6, subject_id: 6, marks: 34, evaluator: "Dr. Rajesh Verma", status: "Revaluation" }
    ],
    notices: [
      { id: 1, title: "Hall Tickets Available for Download", body: "Students can generate and print their End-Sem Dec 2026 hall tickets from the Hall Tickets tab.", date: "2026-11-29" },
      { id: 2, title: "Reporting Time Guidelines", body: "Candidates must report to their allotted examination hall 20 minutes before commencement.", date: "2026-11-26" },
      { id: 3, title: "Revaluation Window Open", body: "Students seeking answer-sheet revaluation may apply within 7 days of result declaration.", date: "2026-11-22" }
    ],
    questionBank: [
      { q: "What is the worst-case time complexity of Binary Search?", opts: ["O(n)", "O(log n)", "O(n log n)", "O(1)"], ans: 1 },
      { q: "Which SQL clause is used to filter aggregated groups?", opts: ["WHERE", "ORDER BY", "HAVING", "DISTINCT"], ans: 2 },
      { q: "Which data structure uses LIFO (Last-In, First-Out) ordering?", opts: ["Queue", "Stack", "Heap", "Graph"], ans: 1 },
      { q: "In Operating Systems, what prevents two processes from entering a critical section simultaneously?", opts: ["Paging", "Mutual Exclusion", "Fragmentation", "Spooling"], ans: 1 },
      { q: "Which normal form eliminates transitive functional dependencies?", opts: ["1NF", "2NF", "3NF", "UNF"], ans: 2 }
    ],
    users: [
      { name: "Controller of Exams", email: "controller@exampro.edu", password: "exam123", role: "Controller" }
    ],
    currentUser: { name: "Controller of Exams", email: "controller@exampro.edu", role: "Controller" }
  };
}

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.exams) && Array.isArray(parsed.subjects)) return parsed;
    }
  } catch (e) {}
  const def = getDefaultData();
  saveState(def);
  return def;
}

function saveState(next = state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}

function nextId(arr) {
  return arr.length ? Math.max(...arr.map(x => Number(x.id) || 0)) + 1 : 1;
}

// -------------------- Validation & Helpers --------------------
function clampMarks(val, max = 100) {
  const n = Math.round(Number(val) || 0);
  return Math.min(max, Math.max(0, n));
}

function computeGrade(pct) {
  if (pct >= 85) return "A+";
  if (pct >= 75) return "A";
  if (pct >= 65) return "B+";
  if (pct >= 55) return "B";
  if (pct >= 40) return "C";
  return "F";
}

function validateSubjectMarks(maxMarks, passMarks) {
  const max = Math.max(10, Math.min(200, Math.round(Number(maxMarks) || 100)));
  const pass = Math.max(1, Math.min(max, Math.round(Number(passMarks) || 40)));
  return { max_marks: max, pass_marks: pass };
}

function isDuplicateRollNo(rollNo, excludeId = null) {
  const target = String(rollNo || "").trim().toUpperCase();
  return state.students.some(s => s.id !== excludeId && s.roll_no.toUpperCase() === target);
}

function sortExamsBy(list, key = examSort.key, asc = examSort.asc) {
  return [...list].sort((a, b) => {
    const va = a[key] ?? "";
    const vb = b[key] ?? "";
    if (typeof va === "number" && typeof vb === "number") return asc ? va - vb : vb - va;
    return asc ? String(va).localeCompare(String(vb)) : String(vb).localeCompare(String(va));
  });
}

function isDuplicateSubjectCode(code, excludeId = null) {
  const target = String(code || "").trim().toUpperCase();
  return state.subjects.some(s => s.id !== excludeId && s.code.toUpperCase() === target);
}

function hasHallConflict(date, slot, hall, excludeId = null) {
  const normHall = String(hall || "").trim().toLowerCase();
  return state.exams.some(e => e.id !== excludeId && e.date === date && e.slot === slot && e.hall.trim().toLowerCase() === normHall);
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function statusBadge(status) {
  const key = String(status).toLowerCase().replace(/\s+/g, "");
  return `<span class="badge badge-${key}">${escapeHtml(status)}</span>`;
}

function getSubject(id) {
  return state.subjects.find(s => s.id === Number(id));
}

function getStudent(id) {
  return state.students.find(s => s.id === Number(id));
}

function computeAllResults() {
  const rows = state.students.map(stu => {
    const sheets = state.answerSheets.filter(a => a.student_id === stu.id);
    const total = sheets.reduce((acc, a) => acc + clampMarks(a.marks, getSubject(a.subject_id)?.max_marks || 100), 0);
    const maxTotal = sheets.reduce((acc, a) => acc + (getSubject(a.subject_id)?.max_marks || 100), 0) || 100;
    const pct = sheets.length ? Number(((total / maxTotal) * 100).toFixed(1)) : 0;
    const grade = computeGrade(pct);
    const passedAll = sheets.length > 0 && sheets.every(a => a.marks >= (getSubject(a.subject_id)?.pass_marks || 40));
    return {
      student: stu,
      sheetsCount: sheets.length,
      total,
      maxTotal,
      pct,
      grade,
      result: passedAll ? "Pass" : "Fail"
    };
  });
  rows.sort((a, b) => b.pct - a.pct);
  rows.forEach((r, idx) => (r.rank = idx + 1));
  return rows;
}

// -------------------- UI Feedback & Modals --------------------
function showToast(msg, type = "success") {
  const c = document.getElementById("toastContainer");
  const t = document.createElement("div");
  t.className = `toast ${type}`;
  t.innerHTML = `<i class="fas ${type === "error" ? "fa-circle-exclamation" : "fa-circle-check"}"></i><span>${escapeHtml(msg)}</span>`;
  c.appendChild(t);
  setTimeout(() => t.remove(), 3200);
}

function openModal(id) {
  const el = document.getElementById(id);
  el.classList.add("show");
  el.setAttribute("aria-hidden", "false");
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (document.activeElement && el.contains(document.activeElement)) document.activeElement.blur();
  el.classList.remove("show");
  el.setAttribute("aria-hidden", "true");
}

function openConfirmModal(title, message, onConfirm) {
  document.getElementById("confirmModalTitle").textContent = title;
  document.getElementById("confirmModalMessage").textContent = message;
  document.getElementById("confirmOkBtn").onclick = () => { closeModal("confirmModal"); onConfirm(); };
  document.getElementById("confirmCancelBtn").onclick = () => closeModal("confirmModal");
  openModal("confirmModal");
}

// -------------------- Navigation --------------------
const sectionMeta = {
  dashboard: "Dashboard",
  schedules: "Exam Scheduling",
  subjects: "Subject Management",
  hallticket: "Hall Ticket Generation",
  "online-exam": "Simulated Online Exam",
  answersheets: "Answer Sheet Management",
  results: "Result Processing & Merit List",
  marksheet: "Student Marksheet",
  reports: "Reports & Export"
};

function navigateTo(sectionId) {
  document.querySelectorAll(".content-section").forEach(s => s.classList.remove("active"));
  document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
  document.getElementById(sectionId)?.classList.add("active");
  document.querySelector(`.nav-link[data-section="${sectionId}"]`)?.classList.add("active");
  document.getElementById("pageTitle").textContent = sectionMeta[sectionId] || "Dashboard";
  closeMobileSidebar();
  renderSection(sectionId);
}

function renderSection(id) {
  document.getElementById("navExamCount").textContent = state.exams.length;
  if (id === "dashboard") renderDashboard();
  else if (id === "schedules") renderSchedules();
  else if (id === "subjects") renderSubjects();
  else if (id === "hallticket") renderHallTicketSection();
  else if (id === "online-exam") renderOnlineExam();
  else if (id === "answersheets") renderAnswerSheets();
  else if (id === "results") renderResults();
  else if (id === "marksheet") renderMarksheetSection();
  else if (id === "reports") renderReports();
}

function openMobileSidebar() {
  document.getElementById("sidebar").classList.add("open");
  document.getElementById("sidebarBackdrop").classList.add("show");
}
function closeMobileSidebar() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebarBackdrop").classList.remove("show");
}

// -------------------- 1. Dashboard --------------------
function renderDashboard() {
  const upcoming = state.exams.filter(e => e.status === "Scheduled").length;
  const evaluated = state.answerSheets.filter(a => a.status === "Evaluated").length;
  const results = computeAllResults();
  const passCount = results.filter(r => r.result === "Pass").length;
  const passRate = results.length ? Math.round((passCount / results.length) * 100) : 0;

  document.getElementById("statTotalExams").textContent = state.exams.length;
  document.getElementById("statUpcomingExams").textContent = `${upcoming} Upcoming`;
  document.getElementById("statTotalSubjects").textContent = state.subjects.length;
  document.getElementById("statTotalSheets").textContent = state.answerSheets.length;
  document.getElementById("statEvaluatedSheets").textContent = `${evaluated} Evaluated`;
  document.getElementById("statPassRate").textContent = `${passRate}%`;

  // Subject Avg Performance Bar Chart
  document.getElementById("subjectChartContainer").innerHTML = state.subjects.map(sub => {
    const sheets = state.answerSheets.filter(a => a.subject_id === sub.id);
    const avg = sheets.length ? Math.round(sheets.reduce((acc, s) => acc + s.marks, 0) / sheets.length) : 0;
    return `
      <div class="bar-row">
        <span class="bar-label" title="${escapeHtml(sub.name)}">${escapeHtml(sub.code)} · ${escapeHtml(sub.name)}</span>
        <div class="bar-track"><div class="bar-fill" style="width:${avg}%"></div></div>
        <span class="bar-count">${avg}%</span>
      </div>`;
  }).join("");

  // Result Grade Donut
  const gradeDefs = [
    { name: "A+", label: "A+ (Distinction)", color: "#059669" },
    { name: "A", label: "A (First Class)", color: "#10B981" },
    { name: "B+", label: "B+ (Second Class)", color: "#D97706" },
    { name: "C", label: "C (Pass)", color: "#64748B" },
    { name: "F", label: "F (Fail)", color: "#DC2626" }
  ];
  const r = 52;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  const totalRes = results.length || 1;
  const segs = gradeDefs.map(gd => {
    const cnt = results.filter(x => x.grade === gd.name).length;
    const len = (cnt / totalRes) * circ;
    const seg = `<circle cx="68" cy="68" r="${r}" fill="none" stroke="${gd.color}" stroke-width="18" stroke-dasharray="${len} ${circ - len}" stroke-dashoffset="-${offset}" />`;
    offset += len;
    return { ...gd, cnt, seg };
  });

  document.getElementById("gradeDonutContainer").innerHTML = `
    <div class="donut-svg-wrap">
      <svg viewBox="0 0 136 136" width="136" height="136" style="transform:rotate(-90deg);">
        <circle cx="68" cy="68" r="${r}" fill="none" stroke="var(--bg-body)" stroke-width="18" />
        ${segs.map(s => s.seg).join("")}
      </svg>
      <div class="donut-center"><strong>${results.length}</strong><span>Students</span></div>
    </div>
    <div class="donut-legend">
      ${segs.map(s => `
        <div class="legend-item" onclick="filterResultsByGrade('${s.name}')">
          <div class="legend-left"><span class="legend-dot" style="background:${s.color}"></span><span>${s.label}</span></div>
          <strong class="mono">${s.cnt}</strong>
        </div>`).join("")}
    </div>`;

  // Upcoming Exams (clickable -> Edit Exam)
  document.getElementById("upcomingExamsBody").innerHTML = state.exams.slice(0, 5).map(e => {
    const sub = getSubject(e.subject_id);
    return `
      <tr class="clickable-row" onclick="openExamModal(${e.id})">
        <td><div class="cell-primary">${sub ? escapeHtml(sub.name) : "Subject"}</div><div class="cell-sub">${escapeHtml(e.title)}</div></td>
        <td><div class="mono">${escapeHtml(e.date)}</div><div class="cell-sub">${escapeHtml(e.slot)}</div></td>
        <td><span class="code-pill">${escapeHtml(e.hall)}</span></td>
        <td>${statusBadge(e.status)}</td>
      </tr>`;
  }).join("");

  // Notices & Toppers
  document.getElementById("noticeCountBadge").textContent = state.notices.length;
  document.getElementById("noticeListContainer").innerHTML = state.notices.map(n => `
    <div class="notice-item">
      <div class="notice-item-head">
        <h4>${escapeHtml(n.title)}</h4>
        <button class="btn-micro-del" onclick="deleteNotice(${n.id})" title="Remove"><i class="fas fa-times"></i></button>
      </div>
      <p>${escapeHtml(n.body)}</p>
      <span class="notice-date">${escapeHtml(n.date)}</span>
    </div>`).join("");

  document.getElementById("dashToppersList").innerHTML = results.slice(0, 4).map(r => `
    <div class="notice-item clickable-row" onclick="openStudentMarksheet(${r.student.id})">
      <div class="notice-item-head">
        <h4>#${r.rank} · ${escapeHtml(r.student.name)} (${escapeHtml(r.student.roll_no)})</h4>
        <span class="code-pill">${r.pct}% (${r.grade})</span>
      </div>
      <p>${escapeHtml(r.student.department)} · ${r.total}/${r.maxTotal} Marks</p>
    </div>`).join("");
}

function filterResultsByGrade(grade) {
  document.getElementById("resultGradeFilter").value = grade;
  navigateTo("results");
}

// -------------------- 2. Exam Scheduling --------------------
function renderSchedules() {
  const q = document.getElementById("examSearchInput").value.trim().toLowerCase();
  const st = document.getElementById("examStatusFilter").value;
  const filtered = sortExamsBy(state.exams.filter(e => {
    const sub = getSubject(e.subject_id);
    const matchQ = !q || e.title.toLowerCase().includes(q) || e.hall.toLowerCase().includes(q) || (sub && sub.name.toLowerCase().includes(q));
    const matchS = !st || e.status === st;
    return matchQ && matchS;
  }), examSort.key, examSort.asc);

  document.getElementById("examsTableBody").innerHTML = filtered.map(e => {
    const sub = getSubject(e.subject_id);
    return `
      <tr>
        <td class="mono">#EX-${e.id}</td>
        <td><div class="cell-primary">${sub ? escapeHtml(sub.name) : "Subject"}</div><div class="cell-sub">${escapeHtml(e.title)}</div></td>
        <td class="mono">${escapeHtml(e.date)}</td>
        <td>${escapeHtml(e.slot)}</td>
        <td><span class="code-pill">${escapeHtml(e.hall)}</span></td>
        <td>${escapeHtml(e.invigilator)}</td>
        <td>${statusBadge(e.status)}</td>
        <td>
          <div class="action-btns">
            <button class="icon-btn" onclick="openExamModal(${e.id})" title="Edit"><i class="fas fa-pen"></i></button>
            <button class="icon-btn btn-danger-icon" onclick="deleteExam(${e.id})" title="Delete"><i class="fas fa-trash"></i></button>
          </div>
        </td>
      </tr>`;
  }).join("");
}

function openExamModal(id = null) {
  const e = id ? state.exams.find(x => x.id === id) : null;
  document.getElementById("modalTitle").textContent = e ? "Edit Exam Schedule" : "Schedule New Exam";
  const subOpts = state.subjects.map(s => `<option value="${s.id}" ${e && e.subject_id === s.id ? "selected" : ""}>${escapeHtml(s.code)} — ${escapeHtml(s.name)}</option>`).join("");
  const statuses = ["Scheduled", "Ongoing", "Completed", "Postponed"].map(st => `<option value="${st}" ${e && e.status === st ? "selected" : ""}>${st}</option>`).join("");

  const form = document.getElementById("modalForm");
  form.innerHTML = `
    <div class="form-grid-2">
      <div class="form-group"><label for="exTitle">Exam Title</label><input id="exTitle" name="title" class="form-input" value="${escapeHtml(e?.title || "End-Sem Theory")}" required /></div>
      <div class="form-group"><label for="exSubject">Subject</label><select id="exSubject" name="subject_id" class="form-select">${subOpts}</select></div>
    </div>
    <div class="form-grid-2">
      <div class="form-group"><label for="exDate">Date</label><input id="exDate" type="date" name="date" class="form-input" value="${escapeHtml(e?.date || "2026-12-20")}" required /></div>
      <div class="form-group"><label for="exSlot">Time Slot</label><input id="exSlot" name="slot" class="form-input" value="${escapeHtml(e?.slot || "09:30 AM - 12:30 PM")}" required /></div>
    </div>
    <div class="form-grid-2">
      <div class="form-group"><label for="exHall">Hall / Room</label><input id="exHall" name="hall" class="form-input" value="${escapeHtml(e?.hall || "Hall A-103")}" required /></div>
      <div class="form-group"><label for="exInv">Invigilator</label><input id="exInv" name="invigilator" class="form-input" value="${escapeHtml(e?.invigilator || "Dr. Arvind Kumar")}" required /></div>
    </div>
    <div class="form-group"><label for="exStatus">Status</label><select id="exStatus" name="status" class="form-select">${statuses}</select></div>
    <div class="modal-footer">
      <button type="button" class="btn btn-outline" onclick="closeModal('crudModal')">Cancel</button>
      <button type="submit" class="btn btn-primary">${e ? "Save Changes" : "Schedule Exam"}</button>
    </div>`;

  form.onsubmit = (ev) => {
    ev.preventDefault();
    const fd = new FormData(form);
    const date = fd.get("date");
    const slot = fd.get("slot").trim();
    const hall = fd.get("hall").trim();
    if (hasHallConflict(date, slot, hall, e?.id ?? null)) {
      return showToast(`${hall} is already booked on ${date} (${slot}).`, "error");
    }
    const payload = {
      id: e ? e.id : nextId(state.exams),
      title: fd.get("title").trim(),
      subject_id: Number(fd.get("subject_id")),
      date, slot, hall,
      invigilator: fd.get("invigilator").trim(),
      status: fd.get("status")
    };
    if (e) state.exams = state.exams.map(x => (x.id === e.id ? payload : x));
    else state.exams.push(payload);
    saveState();
    closeModal("crudModal");
    renderSchedules();
    showToast(e ? "Exam updated." : "Exam scheduled.");
  };
  openModal("crudModal");
}

function deleteExam(id) {
  openConfirmModal("Delete Exam", "Remove this scheduled exam?", () => {
    state.exams = state.exams.filter(e => e.id !== id);
    saveState();
    renderSchedules();
    showToast("Exam deleted.");
  });
}

// -------------------- 3. Subject Management --------------------
function getSubjectEmblemSvg(dept) {
  const d = String(dept || "").toLowerCase();
  if (d.includes("computer")) return `<svg width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M7 6L3 10L7 14M13 6L17 10L13 14M11 4L9 16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  if (d.includes("electron")) return `<svg width="18" height="18" viewBox="0 0 20 20" fill="none"><rect x="6" y="6" width="8" height="8" rx="1.5" stroke="currentColor" stroke-width="1.7"/><path d="M8 2.5V6M12 2.5V6M8 14V17.5M12 14V17.5M2.5 8H6M2.5 12H6M14 8H17.5M14 12H17.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`;
  if (d.includes("mechan")) return `<svg width="18" height="18" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="3" stroke="currentColor" stroke-width="1.7"/><path d="M10 2.5V5M10 15V17.5M2.5 10H5M15 10H17.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`;
  return `<svg width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M3.5 15.5L8 11L11.5 13.5L16.5 6.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

function renderSubjects() {
  const depts = [...new Set(state.subjects.map(s => s.department))];
  const sel = document.getElementById("subjectDeptFilter");
  const prev = sel.value;
  sel.innerHTML = `<option value="">All Departments</option>` + depts.map(d => `<option value="${escapeHtml(d)}">${escapeHtml(d)}</option>`).join("");
  sel.value = prev;

  const q = document.getElementById("subjectSearchInput").value.trim().toLowerCase();
  const dept = sel.value;
  const filtered = state.subjects.filter(s => (!q || s.name.toLowerCase().includes(q) || s.code.toLowerCase().includes(q)) && (!dept || s.department === dept));

  document.getElementById("subjectsGrid").innerHTML = filtered.map(s => `
    <div class="entity-card">
      <div class="course-ribbon">
        <span class="code-pill">${escapeHtml(s.code)}</span>
        <span class="badge badge-ongoing">${s.credits} Credits</span>
      </div>
      <div class="sub-emblem-row">
        <div class="sub-emblem">${getSubjectEmblemSvg(s.department)}</div>
        <div>
          <h3>${escapeHtml(s.name)}</h3>
          <span class="cell-sub">${escapeHtml(s.department)}</span>
        </div>
      </div>
      <div class="dept-stat-strip">
        <div><strong>${s.max_marks}</strong><span>Max Marks</span></div>
        <div><strong>${s.pass_marks}</strong><span>Pass Marks</span></div>
        <div><strong>${s.credits}</strong><span>Credits</span></div>
      </div>
      <div class="entity-card-footer">
        <span class="cell-sub mono">#SUB-${s.id}</span>
        <div class="action-btns">
          <button class="icon-btn" onclick="openSubjectModal(${s.id})" title="Edit"><i class="fas fa-pen"></i></button>
          <button class="icon-btn btn-danger-icon" onclick="deleteSubject(${s.id})" title="Delete"><i class="fas fa-trash"></i></button>
        </div>
      </div>
    </div>`).join("");
}

function openSubjectModal(id = null) {
  const s = id ? state.subjects.find(x => x.id === id) : null;
  document.getElementById("modalTitle").textContent = s ? "Edit Subject" : "Add Subject";
  const form = document.getElementById("modalForm");
  form.innerHTML = `
    <div class="form-grid-2">
      <div class="form-group"><label for="subCode">Subject Code</label><input id="subCode" name="code" class="form-input" value="${escapeHtml(s?.code || "")}" required /></div>
      <div class="form-group"><label for="subName">Subject Name</label><input id="subName" name="name" class="form-input" value="${escapeHtml(s?.name || "")}" required /></div>
    </div>
    <div class="form-grid-2">
      <div class="form-group"><label for="subDept">Department</label><input id="subDept" name="department" class="form-input" value="${escapeHtml(s?.department || "Computer Science")}" required /></div>
      <div class="form-group"><label for="subCredits">Credits</label><input id="subCredits" type="number" min="1" max="6" name="credits" class="form-input" value="${s?.credits ?? 4}" required /></div>
    </div>
    <div class="form-grid-2">
      <div class="form-group"><label for="subMax">Max Marks</label><input id="subMax" type="number" min="10" max="200" name="max_marks" class="form-input" value="${s?.max_marks ?? 100}" required /></div>
      <div class="form-group"><label for="subPass">Pass Marks</label><input id="subPass" type="number" min="5" max="100" name="pass_marks" class="form-input" value="${s?.pass_marks ?? 40}" required /></div>
    </div>
    <div class="modal-footer">
      <button type="button" class="btn btn-outline" onclick="closeModal('crudModal')">Cancel</button>
      <button type="submit" class="btn btn-primary">${s ? "Save" : "Add Subject"}</button>
    </div>`;

  form.onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const code = fd.get("code").trim().toUpperCase();
    if (isDuplicateSubjectCode(code, s?.id ?? null)) return showToast(`Subject code ${code} already exists.`, "error");
    const marks = validateSubjectMarks(fd.get("max_marks"), fd.get("pass_marks"));
    const payload = {
      id: s ? s.id : nextId(state.subjects),
      code,
      name: fd.get("name").trim(),
      department: fd.get("department").trim(),
      credits: Math.min(6, Math.max(1, parseInt(fd.get("credits"), 10) || 4)),
      max_marks: marks.max_marks,
      pass_marks: marks.pass_marks
    };
    if (s) state.subjects = state.subjects.map(x => (x.id === s.id ? payload : x));
    else state.subjects.push(payload);
    saveState();
    closeModal("crudModal");
    renderSubjects();
    showToast("Subject saved.");
  };
  openModal("crudModal");
}

function deleteSubject(id) {
  openConfirmModal("Delete Subject", "Remove this subject from the catalog?", () => {
    state.subjects = state.subjects.filter(s => s.id !== id);
    saveState();
    renderSubjects();
    showToast("Subject deleted.");
  });
}

// -------------------- 4. Hall Ticket Generation --------------------
function renderHallTicketSection() {
  const sel = document.getElementById("hallTicketStudentSelect");
  if (!sel.options.length) {
    sel.innerHTML = state.students.map(s => `<option value="${s.id}">${escapeHtml(s.roll_no)} — ${escapeHtml(s.name)}</option>`).join("");
  }
  const stu = getStudent(sel.value) || state.students[0];
  if (!stu) return;

  const rows = state.exams.map(e => {
    const sub = getSubject(e.subject_id);
    return `
      <tr>
        <td class="mono">${sub ? escapeHtml(sub.code) : ""}</td>
        <td>${sub ? escapeHtml(sub.name) : ""}</td>
        <td class="mono">${escapeHtml(e.date)}</td>
        <td>${escapeHtml(e.slot)}</td>
        <td><span class="code-pill">${escapeHtml(e.hall)}</span></td>
      </tr>`;
  }).join("");

  document.getElementById("hallTicketPreview").innerHTML = `
    <div class="doc-banner">
      <div>
        <h2>EXAMINATION HALL TICKET</h2>
        <p class="card-sub">${escapeHtml(state.examSession)} · Official Admit Card</p>
      </div>
      <span class="code-pill">VERIFIED · ${escapeHtml(stu.roll_no)}</span>
    </div>
    <div class="doc-meta-grid">
      <div><span>Candidate Name</span><strong>${escapeHtml(stu.name)}</strong></div>
      <div><span>Roll Number</span><strong class="mono">${escapeHtml(stu.roll_no)}</strong></div>
      <div><span>Seat Number</span><strong class="mono">${escapeHtml(stu.seat_no)}</strong></div>
      <div><span>Department</span><strong>${escapeHtml(stu.department)}</strong></div>
      <div><span>Semester</span><strong>${escapeHtml(stu.semester)}</strong></div>
      <div><span>Reporting Time</span><strong>20 mins prior</strong></div>
    </div>
    <div class="table-responsive">
      <table class="data-table">
        <thead><tr><th>Code</th><th>Subject</th><th>Date</th><th>Time Slot</th><th>Hall</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <div class="barcode-strip">
      <span>Controller of Examinations · ExamPro</span>
      <span class="mono">HT-${escapeHtml(stu.roll_no)}-2026</span>
    </div>`;
}

// -------------------- 5. Simulated Online Exam --------------------
function renderOnlineExam() {
  const container = document.getElementById("onlineExamContainer");
  if (!onlineExamState.active && !onlineExamState.submitted) {
    const subOpts = state.subjects.map(s => `<option value="${s.id}">${escapeHtml(s.code)} — ${escapeHtml(s.name)}</option>`).join("");
    container.innerHTML = `
      <div class="card-header"><div><h3>Online Examination Simulator</h3><p class="card-sub">5-minute timed MCQ assessment with instant auto-grading</p></div></div>
      <div class="form-grid-2" style="max-width:520px;">
        <div class="form-group"><label for="simSubjectSelect">Select Subject</label><select id="simSubjectSelect" name="simSubject" class="form-select">${subOpts}</select></div>
        <div class="form-group" style="justify-content:flex-end;"><button type="button" class="btn btn-primary" onclick="startOnlineExam()"><i class="fas fa-play"></i> Start Exam</button></div>
      </div>`;
    return;
  }

  if (onlineExamState.submitted) {
    const qs = state.questionBank;
    let score = 0;
    qs.forEach((q, idx) => { if (onlineExamState.answers[idx] === q.ans) score++; });
    const pct = Math.round((score / qs.length) * 100);
    const reviewHtml = qs.map((q, idx) => {
      const chosen = onlineExamState.answers[idx];
      const ok = chosen === q.ans;
      return `
        <div class="review-item ${ok ? "correct" : "wrong"}">
          <strong>Q${idx + 1}. ${escapeHtml(q.q)}</strong>
          <div class="cell-sub" style="margin-top:4px;">Your answer: <strong>${chosen !== undefined ? escapeHtml(q.opts[chosen]) : "Skipped"}</strong> · Correct: <strong>${escapeHtml(q.opts[q.ans])}</strong></div>
        </div>`;
    }).join("");
    container.innerHTML = `
      <div class="exam-sim-header">
        <div><h3>Exam Submitted</h3><p class="card-sub">Instant Auto-Graded Summary &amp; Answer Key</p></div>
        <span class="badge ${pct >= 40 ? "badge-pass" : "badge-fail"}">${pct >= 40 ? "PASSED" : "FAILED"} · ${pct}%</span>
      </div>
      <p style="margin-bottom:12px;">You scored <strong class="mono">${score} / ${qs.length}</strong> (${pct}%).</p>
      <div style="margin-bottom:14px;">${reviewHtml}</div>
      <button type="button" class="btn btn-primary" onclick="resetOnlineExam()"><i class="fas fa-rotate-left"></i> Take Another Exam</button>`;
    return;
  }

  const qIdx = onlineExamState.currentIdx;
  const q = state.questionBank[qIdx];
  const mins = String(Math.floor(onlineExamState.secondsLeft / 60)).padStart(2, "0");
  const secs = String(onlineExamState.secondsLeft % 60).padStart(2, "0");

  container.innerHTML = `
    <div class="exam-sim-header">
      <div><h3>Question ${qIdx + 1} of ${state.questionBank.length}</h3><p class="card-sub">${escapeHtml(getSubject(onlineExamState.subjectId)?.name || "")}</p></div>
      <div class="timer-pill" id="examTimerDisplay">${mins}:${secs}</div>
    </div>
    <div class="q-nav-pills">
      ${state.questionBank.map((_, i) => `<button type="button" class="q-pill ${i === qIdx ? "active" : onlineExamState.answers[i] !== undefined ? "answered" : ""}" onclick="jumpToQuestion(${i})">${i + 1}</button>`).join("")}
    </div>
    <h4>${escapeHtml(q.q)}</h4>
    <div class="option-list">
      ${q.opts.map((opt, oi) => `<button type="button" class="option-btn ${onlineExamState.answers[qIdx] === oi ? "selected" : ""}" onclick="selectExamOption(${qIdx}, ${oi})">${escapeHtml(opt)}</button>`).join("")}
    </div>
    <div class="modal-footer" style="justify-content:space-between;">
      <button type="button" class="btn btn-outline" ${qIdx === 0 ? "disabled" : ""} onclick="jumpToQuestion(${qIdx - 1})">Previous</button>
      <div style="display:flex;gap:8px;">
        ${qIdx < state.questionBank.length - 1 ? `<button type="button" class="btn btn-outline" onclick="jumpToQuestion(${qIdx + 1})">Next</button>` : ""}
        <button type="button" class="btn btn-primary" onclick="submitOnlineExam()">Submit Exam</button>
      </div>
    </div>`;
}

function startOnlineExam() {
  const subId = Number(document.getElementById("simSubjectSelect")?.value || 1);
  onlineExamState = { active: true, subjectId: subId, currentIdx: 0, answers: {}, secondsLeft: 300, submitted: false };
  clearInterval(examTimerHandle);
  examTimerHandle = setInterval(() => {
    onlineExamState.secondsLeft--;
    const el = document.getElementById("examTimerDisplay");
    if (el) {
      const m = String(Math.floor(onlineExamState.secondsLeft / 60)).padStart(2, "0");
      const s = String(onlineExamState.secondsLeft % 60).padStart(2, "0");
      el.textContent = `${m}:${s}`;
    }
    if (onlineExamState.secondsLeft <= 0) submitOnlineExam();
  }, 1000);
  renderOnlineExam();
}

function selectExamOption(qIdx, optIdx) {
  onlineExamState.answers[qIdx] = optIdx;
  renderOnlineExam();
}
function jumpToQuestion(idx) {
  onlineExamState.currentIdx = idx;
  renderOnlineExam();
}
function submitOnlineExam() {
  clearInterval(examTimerHandle);
  onlineExamState.active = false;
  onlineExamState.submitted = true;
  renderOnlineExam();
  showToast("Online exam submitted & graded!");
}
function resetOnlineExam() {
  clearInterval(examTimerHandle);
  onlineExamState = { active: false, subjectId: 1, currentIdx: 0, answers: {}, secondsLeft: 300, submitted: false };
  renderOnlineExam();
}

// -------------------- 6. Answer Sheet Management --------------------
function renderAnswerSheets() {
  const q = document.getElementById("sheetSearchInput").value.trim().toLowerCase();
  const st = document.getElementById("sheetStatusFilter").value;
  const filtered = state.answerSheets.filter(a => {
    const stu = getStudent(a.student_id);
    const sub = getSubject(a.subject_id);
    const matchQ = !q || (stu && (stu.name.toLowerCase().includes(q) || stu.roll_no.toLowerCase().includes(q))) || (sub && sub.name.toLowerCase().includes(q));
    const matchS = !st || a.status === st;
    return matchQ && matchS;
  });

  document.getElementById("sheetsTableBody").innerHTML = filtered.map(a => {
    const stu = getStudent(a.student_id);
    const sub = getSubject(a.subject_id);
    return `
      <tr>
        <td class="mono">#AS-${a.id}</td>
        <td><div class="cell-primary">${stu ? escapeHtml(stu.name) : "Student"}</div><div class="cell-sub mono">${stu ? escapeHtml(stu.roll_no) : ""}</div></td>
        <td>${sub ? `${escapeHtml(sub.code)} · ${escapeHtml(sub.name)}` : ""}</td>
        <td class="mono"><strong>${a.marks}</strong> / ${sub?.max_marks || 100}</td>
        <td>${escapeHtml(a.evaluator)}</td>
        <td>${statusBadge(a.status)}</td>
        <td>
          <div class="action-btns">
            <button class="btn btn-sm btn-outline" onclick="openSheetModal(${a.id})"><i class="fas fa-pen"></i> Evaluate</button>
            <button class="icon-btn btn-danger-icon" onclick="deleteAnswerSheet(${a.id})" title="Delete"><i class="fas fa-trash"></i></button>
          </div>
        </td>
      </tr>`;
  }).join("");
}

function openSheetModal(id = null) {
  const a = id ? state.answerSheets.find(x => x.id === id) : null;
  document.getElementById("modalTitle").textContent = a ? `Evaluate Sheet #AS-${a.id}` : "Log Answer Sheet";
  const stuOpts = state.students.map(s => `<option value="${s.id}" ${a && a.student_id === s.id ? "selected" : ""}>${escapeHtml(s.roll_no)} — ${escapeHtml(s.name)}</option>`).join("");
  const subOpts = state.subjects.map(s => `<option value="${s.id}" ${a && a.subject_id === s.id ? "selected" : ""}>${escapeHtml(s.code)} — ${escapeHtml(s.name)}</option>`).join("");
  const stOpts = ["Evaluated", "Pending", "Revaluation"].map(st => `<option value="${st}" ${a && a.status === st ? "selected" : ""}>${st}</option>`).join("");

  const form = document.getElementById("modalForm");
  form.innerHTML = `
    <div class="form-grid-2">
      <div class="form-group"><label for="asStu">Student</label><select id="asStu" name="student_id" class="form-select">${stuOpts}</select></div>
      <div class="form-group"><label for="asSub">Subject</label><select id="asSub" name="subject_id" class="form-select">${subOpts}</select></div>
    </div>
    <div class="form-grid-2">
      <div class="form-group"><label for="asMarks">Marks (0 - 100)</label><input id="asMarks" type="number" min="0" max="100" name="marks" class="form-input" value="${a?.marks ?? 75}" required /></div>
      <div class="form-group"><label for="asStatus">Status</label><select id="asStatus" name="status" class="form-select">${stOpts}</select></div>
    </div>
    <div class="form-group"><label for="asEval">Evaluator</label><input id="asEval" name="evaluator" class="form-input" value="${escapeHtml(a?.evaluator || "Dr. Arvind Kumar")}" required /></div>
    <div class="modal-footer">
      <button type="button" class="btn btn-outline" onclick="closeModal('crudModal')">Cancel</button>
      <button type="submit" class="btn btn-primary">Save Evaluation</button>
    </div>`;

  form.onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const subId = Number(fd.get("subject_id"));
    const maxM = getSubject(subId)?.max_marks || 100;
    const payload = {
      id: a ? a.id : nextId(state.answerSheets),
      student_id: Number(fd.get("student_id")),
      subject_id: subId,
      marks: clampMarks(fd.get("marks"), maxM),
      evaluator: fd.get("evaluator").trim(),
      status: fd.get("status")
    };
    if (a) state.answerSheets = state.answerSheets.map(x => (x.id === a.id ? payload : x));
    else state.answerSheets.push(payload);
    saveState();
    closeModal("crudModal");
    renderAnswerSheets();
    showToast("Answer sheet evaluation saved.");
  };
  openModal("crudModal");
}

function deleteAnswerSheet(id) {
  openConfirmModal("Delete Answer Sheet", "Remove this answer sheet record?", () => {
    state.answerSheets = state.answerSheets.filter(a => a.id !== id);
    saveState();
    renderAnswerSheets();
    showToast("Answer sheet deleted.");
  });
}

function openCandidateModal() {
  document.getElementById("modalTitle").textContent = "Register Exam Candidate";
  const form = document.getElementById("modalForm");
  form.innerHTML = `
    <div class="form-grid-2">
      <div class="form-group"><label for="candRoll">Roll Number</label><input id="candRoll" name="roll_no" class="form-input" placeholder="e.g. 2026CS007" required /></div>
      <div class="form-group"><label for="candName">Full Name</label><input id="candName" name="name" class="form-input" required /></div>
    </div>
    <div class="form-grid-2">
      <div class="form-group"><label for="candDept">Department</label><input id="candDept" name="department" class="form-input" value="Computer Science" required /></div>
      <div class="form-group"><label for="candSem">Semester</label><input id="candSem" name="semester" class="form-input" value="5th Sem" required /></div>
    </div>
    <div class="form-group"><label for="candSeat">Seat Number</label><input id="candSeat" name="seat_no" class="form-input" placeholder="e.g. A-18" required /></div>
    <div class="modal-footer">
      <button type="button" class="btn btn-outline" onclick="closeModal('crudModal')">Cancel</button>
      <button type="submit" class="btn btn-primary">Register Candidate</button>
    </div>`;
  form.onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const roll_no = fd.get("roll_no").trim().toUpperCase();
    if (isDuplicateRollNo(roll_no)) return showToast(`Roll number ${roll_no} already exists.`, "error");
    state.students.push({
      id: nextId(state.students),
      roll_no,
      name: fd.get("name").trim(),
      department: fd.get("department").trim(),
      semester: fd.get("semester").trim(),
      seat_no: fd.get("seat_no").trim().toUpperCase()
    });
    saveState();
    closeModal("crudModal");
    renderResults();
    showToast("Candidate registered.");
  };
  openModal("crudModal");
}

// -------------------- 7. Results & Merit List --------------------
function renderResults() {
  const q = document.getElementById("resultSearchInput").value.trim().toLowerCase();
  const grade = document.getElementById("resultGradeFilter").value;
  const rows = computeAllResults().filter(r => (!q || r.student.name.toLowerCase().includes(q) || r.student.roll_no.toLowerCase().includes(q)) && (!grade || r.grade === grade));

  document.getElementById("resultsTableBody").innerHTML = rows.map(r => `
    <tr>
      <td class="mono"><strong>#${r.rank}</strong></td>
      <td class="mono">${escapeHtml(r.student.roll_no)}</td>
      <td><div class="cell-primary">${escapeHtml(r.student.name)}</div><div class="cell-sub">${escapeHtml(r.student.department)}</div></td>
      <td class="mono">${r.total} / ${r.maxTotal}</td>
      <td class="mono"><strong>${r.pct}%</strong></td>
      <td><span class="code-pill">${r.grade}</span></td>
      <td>${statusBadge(r.result)}</td>
      <td><button class="btn btn-sm btn-outline" onclick="openStudentMarksheet(${r.student.id})"><i class="fas fa-file-lines"></i> Marksheet</button></td>
    </tr>`).join("");
}

function openStudentMarksheet(studentId) {
  document.getElementById("marksheetStudentSelect").value = String(studentId);
  navigateTo("marksheet");
}

// -------------------- 8. Marksheet --------------------
function renderMarksheetSection() {
  const sel = document.getElementById("marksheetStudentSelect");
  if (!sel.options.length) {
    sel.innerHTML = state.students.map(s => `<option value="${s.id}">${escapeHtml(s.roll_no)} — ${escapeHtml(s.name)}</option>`).join("");
  }
  const stu = getStudent(sel.value) || state.students[0];
  if (!stu) return;

  const res = computeAllResults().find(r => r.student.id === stu.id);
  const sheets = state.answerSheets.filter(a => a.student_id === stu.id);
  const rows = sheets.map(a => {
    const sub = getSubject(a.subject_id);
    const passed = a.marks >= (sub?.pass_marks || 40);
    return `
      <tr>
        <td class="mono">${sub ? escapeHtml(sub.code) : ""}</td>
        <td>${sub ? escapeHtml(sub.name) : ""}</td>
        <td class="mono">${sub?.max_marks || 100}</td>
        <td class="mono">${sub?.pass_marks || 40}</td>
        <td class="mono"><strong>${a.marks}</strong></td>
        <td>${statusBadge(passed ? "Pass" : "Fail")}</td>
      </tr>`;
  }).join("");

  document.getElementById("marksheetPreview").innerHTML = `
    <div class="doc-banner">
      <div>
        <h2>STATEMENT OF MARKS</h2>
        <p class="card-sub">${escapeHtml(state.examSession)} · Official Academic Transcript</p>
      </div>
      ${statusBadge(res?.result || "Pass")}
    </div>
    <div class="doc-meta-grid">
      <div><span>Student Name</span><strong>${escapeHtml(stu.name)}</strong></div>
      <div><span>Roll Number</span><strong class="mono">${escapeHtml(stu.roll_no)}</strong></div>
      <div><span>Department</span><strong>${escapeHtml(stu.department)}</strong></div>
      <div><span>Total Marks</span><strong class="mono">${res?.total || 0} / ${res?.maxTotal || 100}</strong></div>
      <div><span>Percentage &amp; Grade</span><strong class="mono">${res?.pct || 0}% (${res?.grade || "C"})</strong></div>
      <div><span>Merit Rank</span><strong class="mono">#${res?.rank || 1}</strong></div>
    </div>
    <div class="table-responsive">
      <table class="data-table">
        <thead><tr><th>Code</th><th>Subject</th><th>Max</th><th>Pass</th><th>Obtained</th><th>Status</th></tr></thead>
        <tbody>${rows || `<tr><td colspan="6" style="text-align:center;">No evaluated answer sheets yet.</td></tr>`}</tbody>
      </table>
    </div>
    <div class="barcode-strip">
      <span>Controller of Examinations · ExamPro</span>
      <span class="mono">MS-${escapeHtml(stu.roll_no)}-2026</span>
    </div>`;
}

// -------------------- 9. Reports & Backup --------------------
function getReportDataset(type) {
  if (type === "schedules") {
    return {
      title: "Examination Schedule Report",
      headers: ["ID", "Exam", "Subject", "Date", "Slot", "Hall", "Invigilator", "Status"],
      rows: state.exams.map(e => [e.id, e.title, getSubject(e.subject_id)?.name || "", e.date, e.slot, e.hall, e.invigilator, e.status])
    };
  }
  if (type === "subjects") {
    return {
      title: "Subject Catalog Report",
      headers: ["Code", "Subject", "Department", "Credits", "Max Marks", "Pass Marks"],
      rows: state.subjects.map(s => [s.code, s.name, s.department, s.credits, s.max_marks, s.pass_marks])
    };
  }
  if (type === "answersheets") {
    return {
      title: "Answer Sheet Evaluation Report",
      headers: ["Sheet ID", "Roll No", "Student", "Subject", "Marks", "Evaluator", "Status"],
      rows: state.answerSheets.map(a => [a.id, getStudent(a.student_id)?.roll_no || "", getStudent(a.student_id)?.name || "", getSubject(a.subject_id)?.name || "", a.marks, a.evaluator, a.status])
    };
  }
  return {
    title: "Consolidated Result & Merit Report",
    headers: ["Rank", "Roll No", "Student", "Department", "Total", "Percentage", "Grade", "Result"],
    rows: computeAllResults().map(r => [r.rank, r.student.roll_no, r.student.name, r.student.department, `${r.total}/${r.maxTotal}`, `${r.pct}%`, r.grade, r.result])
  };
}

function renderReports() {
  const type = document.getElementById("reportTypeSelect").value;
  const ds = getReportDataset(type);
  document.getElementById("reportTitle").textContent = ds.title;
  document.getElementById("reportMeta").textContent = `Generated on ${new Date().toLocaleDateString()} · ${ds.rows.length} records`;
  document.getElementById("reportTableHead").innerHTML = `<tr>${ds.headers.map(h => `<th>${escapeHtml(h)}</th>`).join("")}</tr>`;
  document.getElementById("reportTableBody").innerHTML = ds.rows.map(r => `<tr>${r.map(c => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`).join("");
}

function exportReportCSV() {
  const type = document.getElementById("reportTypeSelect").value;
  const ds = getReportDataset(type);
  const lines = [ds.headers.map(h => `"${String(h).replace(/"/g, '""')}"`).join(","), ...ds.rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(","))];
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `exampro_${type}_report.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("CSV report downloaded.");
}

function exportBackupJSON() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `exampro_backup_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("JSON backup exported.");
}

function importBackupJSON(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const parsed = JSON.parse(e.target.result);
      if (!parsed || !Array.isArray(parsed.exams) || !Array.isArray(parsed.subjects)) return showToast("Invalid backup JSON.", "error");
      state = parsed;
      saveState();
      updateUserUI();
      navigateTo("dashboard");
      showToast("Backup restored!");
    } catch { showToast("Failed to parse JSON.", "error"); }
  };
  reader.readAsText(file);
}

// -------------------- Notices, Auth & Theme --------------------
function openNoticeModal() {
  document.getElementById("modalTitle").textContent = "Post Exam Bulletin";
  const form = document.getElementById("modalForm");
  form.innerHTML = `
    <div class="form-group"><label for="noticeTitle">Title</label><input id="noticeTitle" name="title" class="form-input" required /></div>
    <div class="form-group"><label for="noticeBody">Details</label><textarea id="noticeBody" name="body" rows="3" class="form-textarea" required></textarea></div>
    <div class="modal-footer"><button type="button" class="btn btn-outline" onclick="closeModal('crudModal')">Cancel</button><button type="submit" class="btn btn-primary">Post</button></div>`;
  form.onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    state.notices.unshift({ id: nextId(state.notices), title: fd.get("title").trim(), body: fd.get("body").trim(), date: new Date().toISOString().slice(0, 10) });
    saveState();
    closeModal("crudModal");
    renderDashboard();
    showToast("Bulletin posted.");
  };
  openModal("crudModal");
}

function deleteNotice(id) {
  state.notices = state.notices.filter(n => n.id !== id);
  saveState();
  renderDashboard();
  showToast("Bulletin removed.");
}

function updateUserUI() {
  const user = state.currentUser || { name: "Guest", email: "Not signed in", role: "Visitor" };
  document.getElementById("currentUserName").textContent = user.name.split(" ")[0];
  document.getElementById("userAvatar").textContent = user.name.split(" ").map(p => p[0]).join("").slice(0, 2).toUpperCase() || "EP";
  const banner = document.getElementById("activeSessionBanner");
  if (banner) {
    banner.style.display = state.currentUser ? "flex" : "none";
    document.getElementById("sessionBannerName").textContent = user.name;
    document.getElementById("sessionBannerEmail").textContent = `${user.email || ""} · ${user.role}`;
  }
}

function logoutUser() {
  state.currentUser = null;
  saveState();
  updateUserUI();
  showToast("Signed out.");
}

function initAuth() {
  document.querySelectorAll(".auth-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".auth-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const mode = tab.dataset.authTab;
      document.getElementById("loginForm").classList.toggle("hidden", mode !== "login");
      document.getElementById("registerForm").classList.toggle("hidden", mode !== "register");
    });
  });
  document.getElementById("logoutBtn").addEventListener("click", logoutUser);
  document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const pw = document.getElementById("loginPassword").value;
    const found = state.users.find(u => u.email.toLowerCase() === email && u.password === pw);
    if (!found) return showToast("Invalid credentials.", "error");
    state.currentUser = { name: found.name, email: found.email, role: found.role };
    saveState();
    updateUserUI();
    closeModal("authModal");
    showToast(`Welcome, ${found.name}!`);
  });
  document.getElementById("registerForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const role = document.getElementById("regRole").value;
    const password = document.getElementById("regPassword").value;
    if (state.users.some(u => u.email.toLowerCase() === email.toLowerCase())) return showToast("Email already exists.", "error");
    state.users.push({ name, email, role, password });
    state.currentUser = { name, email, role };
    saveState();
    updateUserUI();
    closeModal("authModal");
    showToast("Account created!");
  });
}

function initTheme() {
  if (localStorage.getItem(THEME_KEY) === "dark") document.body.classList.add("dark");
  const icon = document.querySelector("#darkModeToggle i");
  const sync = () => { icon.className = document.body.classList.contains("dark") ? "fas fa-sun" : "fas fa-moon"; };
  sync();
  document.getElementById("darkModeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem(THEME_KEY, document.body.classList.contains("dark") ? "dark" : "light");
    sync();
  });
}

function bindEvents() {
  document.querySelectorAll(".nav-link").forEach(l => l.addEventListener("click", (e) => { e.preventDefault(); navigateTo(l.dataset.section); }));
  document.querySelectorAll("[data-goto]").forEach(b => b.addEventListener("click", () => navigateTo(b.dataset.goto)));
  document.getElementById("menuToggleBtn").addEventListener("click", openMobileSidebar);
  document.getElementById("closeSidebarBtn").addEventListener("click", closeMobileSidebar);
  document.getElementById("sidebarBackdrop").addEventListener("click", closeMobileSidebar);
  document.querySelectorAll(".close-modal").forEach(b => b.addEventListener("click", () => closeModal(b.dataset.close)));
  document.querySelectorAll(".modal-overlay").forEach(o => o.addEventListener("click", (e) => { if (e.target === o) closeModal(o.id); }));

  document.getElementById("openAuthModalBtn").addEventListener("click", () => openModal("authModal"));
  document.getElementById("userChipBtn").addEventListener("click", () => openModal("authModal"));
  document.getElementById("resetDataBtn").addEventListener("click", () => {
    openConfirmModal("Reset Demo Data", "Restore all exams, subjects, answer sheets, and results to defaults?", () => {
      state = getDefaultData();
      saveState();
      updateUserUI();
      navigateTo("dashboard");
      showToast("Demo data restored.");
    });
  });

  const sessSel = document.getElementById("examSessionSelect");
  sessSel.value = state.examSession || "End-Sem Dec 2026";
  sessSel.addEventListener("change", (e) => { state.examSession = e.target.value; saveState(); renderDashboard(); });

  document.getElementById("globalSearchInput").addEventListener("input", (e) => {
    const q = e.target.value.trim();
    if (!q) return;
    document.getElementById("examSearchInput").value = q;
    navigateTo("schedules");
  });
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); document.getElementById("globalSearchInput").focus(); }
    else if (e.key === "Escape") document.querySelectorAll(".modal-overlay.show").forEach(m => closeModal(m.id));
  });

  document.querySelectorAll("[data-dash-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-dash-tab]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const tab = btn.dataset.dashTab;
      document.getElementById("noticeListContainer").classList.toggle("hidden", tab !== "notices");
      document.getElementById("dashToppersList").classList.toggle("hidden", tab !== "toppers");
    });
  });

  document.getElementById("quickScheduleBtn").addEventListener("click", () => openExamModal());
  document.getElementById("addExamBtn").addEventListener("click", () => openExamModal());
  document.getElementById("examSearchInput").addEventListener("input", renderSchedules);
  document.getElementById("examStatusFilter").addEventListener("change", renderSchedules);

  document.getElementById("addSubjectBtn").addEventListener("click", () => openSubjectModal());
  document.getElementById("subjectSearchInput").addEventListener("input", renderSubjects);
  document.getElementById("subjectDeptFilter").addEventListener("change", renderSubjects);

  document.getElementById("hallTicketStudentSelect").addEventListener("change", renderHallTicketSection);
  document.getElementById("printHallTicketBtn").addEventListener("click", () => window.print());

  document.getElementById("addSheetBtn").addEventListener("click", () => openSheetModal());
  document.getElementById("sheetSearchInput").addEventListener("input", renderAnswerSheets);
  document.getElementById("sheetStatusFilter").addEventListener("change", renderAnswerSheets);

  document.querySelectorAll("#schedules th.sortable").forEach(th => {
    th.addEventListener("click", () => {
      const k = th.dataset.examSort;
      if (examSort.key === k) examSort.asc = !examSort.asc;
      else { examSort.key = k; examSort.asc = true; }
      renderSchedules();
    });
  });

  document.getElementById("addCandidateBtn").addEventListener("click", openCandidateModal);
  document.getElementById("resultSearchInput").addEventListener("input", renderResults);
  document.getElementById("resultGradeFilter").addEventListener("change", renderResults);
  document.getElementById("reprocessResultsBtn").addEventListener("click", () => { renderResults(); showToast("Merit ranks recomputed."); });

  document.getElementById("marksheetStudentSelect").addEventListener("change", renderMarksheetSection);
  document.getElementById("printMarksheetBtn").addEventListener("click", () => window.print());

  document.getElementById("reportTypeSelect").addEventListener("change", renderReports);
  document.getElementById("exportCsvBtn").addEventListener("click", exportReportCSV);
  document.getElementById("exportPdfBtn").addEventListener("click", () => window.print());
  document.getElementById("exportJsonBtn").addEventListener("click", exportBackupJSON);
  document.getElementById("importJsonInput").addEventListener("change", (e) => importBackupJSON(e.target.files[0]));
  document.getElementById("addNoticeBtn").addEventListener("click", openNoticeModal);
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initAuth();
  updateUserUI();
  bindEvents();
  navigateTo("dashboard");
});
