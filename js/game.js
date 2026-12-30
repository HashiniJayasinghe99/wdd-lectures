// js/game.js
// ---------------------------------------------------------------
// The game side of the site: levels, session stars, badges, quests
// and study days.
//
// Levels, stars and badges are WORKED OUT from the progress that is
// already saved (completed items and quiz scores). Nothing extra is
// stored in the database, so its rules do not need to change.
// Study days are the exception: they are kept on the student's device.
// ---------------------------------------------------------------

import { LEVELS, LEARNING_OUTCOMES } from "./config.js";
import { getAllLectures, itemKey, lectureProgress, overallProgress } from "./progress.js";
import { escapeHtml } from "./ui.js";

const GOOD_QUIZ = 0.8; // 80% earns the quiz star

// ---------- Levels ----------

// 130 points -> { number: 3, name: "Tag Builder", percent: 10, toNext: 90, next: {...} }
export function getLevel(points) {
  let index = 0;
  LEVELS.forEach((level, i) => {
    if (points >= level.points) index = i;
  });
  const current = LEVELS[index];
  const next = LEVELS[index + 1] || null;
  return {
    number: index + 1,
    name: current.name,
    next,
    toNext: next ? next.points - points : 0,
    percent: next ? Math.round(((points - current.points) / (next.points - current.points)) * 100) : 100,
  };
}

// ---------- Session stars ----------

const isDone = (student, lecture, item) => Boolean(student.completed[itemKey(lecture.id, item.id)]);

function quizResult(student, lecture) {
  const quiz = lecture.items.find((item) => item.type === "quiz");
  if (!quiz) return 0;
  return (student.scores[itemKey(lecture.id, quiz.id)] || 0) / quiz.questions;
}

// Three stars: all theory read, all activities done, quiz score of 80% or more.
export function getStars(student, lecture) {
  const allDone = (type) =>
    lecture.items.filter((item) => item.type === type).every((item) => isDone(student, lecture, item));
  return [
    { label: "all theory read", earned: allDone("read") },
    { label: "all activities done", earned: allDone("activity") },
    { label: "80% or more in the quiz", earned: quizResult(student, lecture) >= GOOD_QUIZ },
  ];
}

export function starsHtml(student, lecture) {
  const stars = getStars(student, lecture);
  const earned = stars.filter((star) => star.earned).length;
  const title = stars.map((star) => `${star.earned ? "Earned" : "To earn"}: ${star.label}`).join(". ");
  return `<span class="stars" role="img" aria-label="${earned} of 3 stars. ${title}" title="${title}">${stars
    .map(
      (star) =>
        `<svg class="${star.earned ? "on" : ""}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.500l2.900 6 6.600.9-4.800 4.600 1.200 6.500L12 17.400l-5.900 3.100 1.200-6.500L2.500 9.400l6.600-.9z"/></svg>`
    )
    .join("")}</span>`;
}

// ---------- Badges ----------
// "goal" and "progress" let a locked badge show how close the student is.
// "icon" is a drawing on a 24 x 24 grid.

function countDone(student, type) {
  return getAllLectures().reduce(
    (sum, lecture) =>
      sum + lecture.items.filter((item) => (!type || item.type === type) && isDone(student, lecture, item)).length,
    0
  );
}

const quizzesAtLeast = (student, share) =>
  getAllLectures().filter((lecture) => quizResult(student, lecture) >= share).length;

const bestStars = (student) =>
  Math.max(0, ...getAllLectures().map((lecture) => getStars(student, lecture).filter((star) => star.earned).length));

function outcomePercent(student, loId) {
  const lectures = LEARNING_OUTCOMES.find((lo) => lo.id === loId).lectures;
  const totals = lectures.map((lecture) => lectureProgress(student, lecture));
  const total = totals.reduce((sum, t) => sum + t.total, 0);
  return total ? Math.floor((totals.reduce((sum, t) => sum + t.done, 0) / total) * 100) : 0;
}

const BADGES = [
  { id: "first", name: "First Step", how: "Complete your first item", goal: 1, progress: (s) => countDone(s), colour: "blue",
    icon: "M5 21V4l13 4.500L5 13" },
  { id: "reader", name: "Bookworm", how: "Read 15 theory topics", goal: 15, progress: (s) => countDone(s, "read"), colour: "blue",
    icon: "M12 6c-2-1.500-5-2-9-2v14c4 0 7 .5 9 2 2-1.500 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14" },
  { id: "maker", name: "Maker", how: "Finish 5 activities", goal: 5, progress: (s) => countDone(s, "activity"), colour: "green",
    icon: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" },
  { id: "builder", name: "Master Builder", how: "Finish 20 activities", goal: 20, progress: (s) => countDone(s, "activity"), colour: "green",
    icon: "M4 20h7v-6H4zM13 20h7v-6h-7zM8.500 12h7V6h-7z" },
  { id: "sharp", name: "Sharp Mind", how: "Score 80% or more in 3 quizzes", goal: 3, progress: (s) => quizzesAtLeast(s, GOOD_QUIZ), colour: "purple",
    icon: "M12 3a6 6 0 0 0-4 10.500c1 1 1 2 1 2.500h6c0-.5 0-1.500 1-2.500A6 6 0 0 0 12 3zM10 20h4" },
  { id: "perfect", name: "Bullseye", how: "Get every question right in a quiz", goal: 1, progress: (s) => quizzesAtLeast(s, 1), colour: "purple",
    icon: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM16.500 12a4.500 4.500 0 1 1-9 0 4.500 4.500 0 0 1 9 0zM12 12h.01" },
  { id: "stars", name: "Three Stars", how: "Earn all 3 stars in one session", goal: 3, progress: bestStars, colour: "amber",
    icon: "M12 3l2.700 5.700 6.300.8-4.600 4.300 1.200 6.200-5.600-3-5.600 3 1.200-6.200L3 9.500l6.300-.8z" },
  { id: "lo2", name: "Tech Expert", how: "Complete every LO2 session", goal: 100, percent: true, progress: (s) => outcomePercent(s, "LO2"), colour: "blue",
    icon: "M4 5h16v11H4zM9 20h6M12 16v4" },
  { id: "lo3", name: "Site Creator", how: "Complete every LO3 session", goal: 100, percent: true, progress: (s) => outcomePercent(s, "LO3"), colour: "green",
    icon: "M4 20l1-4L16 5l3 3L8 19zM14 7l3 3" },
  { id: "live", name: "Gone Live", how: "Publish your site on GitHub Pages (LO3 Session 06)", goal: 1, progress: (s) => Number(Boolean(s.completed.s06_a_github)), colour: "amber",
    icon: "M12 15l-3-3c1-5 4-8 10-9-1 6-4 9-9 10M9 12H5l2-4h4M12 15v4l4-2v-4M5 19l3-3" },
  { id: "half", name: "Halfway Hero", how: "Complete 50% of the course", goal: 50, percent: true, progress: (s) => overallProgress(s).percent, colour: "purple",
    icon: "M3 19l6-10 4 6 2-3 6 7zM17 7h.01" },
  { id: "champion", name: "Champion", how: "Complete the whole course", goal: 100, percent: true, progress: (s) => overallProgress(s).percent, colour: "amber",
    icon: "M7 4h10v6a5 5 0 0 1-10 0zM7 6H4c0 3 1 5 3 5M17 6h3c0 3-1 5-3 5M12 15v4M8 20h8" },
];

// Every badge with "earned" and "done" worked out for this student (or for a visitor: null).
export function getBadges(student) {
  return BADGES.map((badge) => {
    const done = student ? Math.min(badge.progress(student), badge.goal) : 0;
    return { ...badge, done, earned: done >= badge.goal };
  });
}

export function medalHtml(badge) {
  return `
    <span class="medal medal-${badge.colour} ${badge.earned ? "" : "locked"}" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d="${badge.icon}"/></svg>
    </span>`;
}

export function badgeWallHtml(badges) {
  return `<ul class="badge-wall">${badges
    .map((badge) => {
      const unit = badge.percent ? "%" : "";
      const state = badge.earned ? "Earned" : `${badge.done}${unit} of ${badge.goal}${unit}`;
      return `
        <li class="${badge.earned ? "earned" : ""}">
          ${medalHtml(badge)}
          <strong>${escapeHtml(badge.name)}</strong>
          <span>${escapeHtml(badge.how)}</span>
          <small>${state}</small>
        </li>`;
    })
    .join("")}</ul>`;
}

// ---------- Quests: useful next steps ----------
// Suggests the next theory step, the next activity, and a quiz to take or improve.
export function getQuests(student) {
  const quests = [];
  const lectures = getAllLectures();
  const link = (lecture, item) => `${lecture.page}#${item.id}`;

  for (const [type, verb] of [["read", "Read"], ["activity", "Do"]]) {
    for (const lecture of lectures) {
      const item = lecture.items.find((i) => i.type === type && !isDone(student, lecture, i));
      if (!item) continue;
      quests.push({ type, verb, title: item.title, lecture, href: link(lecture, item) });
      break;
    }
  }

  const quizLecture = lectures.find((lecture) => quizResult(student, lecture) < GOOD_QUIZ);
  if (quizLecture) {
    const item = quizLecture.items.find((i) => i.type === "quiz");
    const taken = isDone(student, quizLecture, item);
    quests.push({ type: "quiz", verb: taken ? "Improve" : "Take", title: item.title, lecture: quizLecture, href: link(quizLecture, item) });
  }
  return quests;
}

// ---------- Study days (kept on this device only) ----------

const studyKey = (student) => `wdd-study-days-${student.regNo}`;

// Date -> "2026-12-30" in the student's own time zone
function dayText(date) {
  const two = (number) => String(number).padStart(2, "0");
  return `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;
}

function readStudyDays(student) {
  try {
    return JSON.parse(localStorage.getItem(studyKey(student))) || [];
  } catch {
    return [];
  }
}

export function recordStudyDay(student) {
  const today = dayText(new Date());
  const days = readStudyDays(student);
  if (days.includes(today)) return;
  try {
    localStorage.setItem(studyKey(student), JSON.stringify([...days, today].slice(-60)));
  } catch {
    // Storage is blocked or full: study days are optional, so carry on.
  }
}

// Monday to Sunday of this week -> [{ label: "M", name: "Monday", studied: true, today: false }, ...]
export function getStudyWeek(student) {
  const days = readStudyDays(student);
  const now = new Date();
  const mondayOffset = (now.getDay() + 6) % 7;
  return ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((name, i) => {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - mondayOffset + i);
    return { name, label: name[0], studied: days.includes(dayText(date)), today: i === mondayOffset };
  });
}
