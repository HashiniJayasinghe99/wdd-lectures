// js/rewards.js
// ---------------------------------------------------------------
// Shows a reward card on lecture pages when a student reaches a new
// level, earns a badge or gets another star. The card does not block
// the page, so nobody is interrupted while they read.
// ---------------------------------------------------------------

import { getCurrentStudent, onAuthChange } from "./auth.js";
import { getBadges, getLevel, getStars, medalHtml, recordStudyDay } from "./game.js";
import { celebrate, escapeHtml, rootPath } from "./ui.js";

const SHOW_SECONDS = 7;

let before = null; // what the student had before the latest change
const waiting = [];
let showing = false;

function takeSnapshot(lecture) {
  const student = getCurrentStudent();
  if (!student) return null;
  return {
    regNo: student.regNo,
    level: getLevel(student.points),
    stars: getStars(student, lecture).filter((star) => star.earned).length,
    badges: getBadges(student).filter((badge) => badge.earned),
  };
}

export function setupRewards(lecture) {
  before = takeSnapshot(lecture);

  // A different student signed in: start again from their own progress.
  onAuthChange((student) => {
    if (!student || !before || before.regNo !== student.regNo) before = takeSnapshot(lecture);
  });

  document.addEventListener("progress-changed", () => {
    const now = takeSnapshot(lecture);
    if (!now) return;
    recordStudyDay(getCurrentStudent());

    if (before) {
      if (now.level.number > before.level.number) {
        waiting.push({
          title: `Level ${now.level.number}: ${now.level.name}`,
          text: now.level.next ? `${now.level.toNext} points to ${now.level.next.name}.` : "You have reached the top level!",
        });
      }
      now.badges
        .filter((badge) => !before.badges.some((old) => old.id === badge.id))
        .forEach((badge) => waiting.push({ title: `New badge: ${badge.name}`, text: badge.how, medal: medalHtml(badge) }));
      if (now.stars > before.stars) {
        waiting.push({ title: `${now.stars} of 3 stars`, text: now.stars === 3 ? "This session is fully mastered." : "Another star for this session." });
      }
    }
    before = now;
    showNext();
  });
}

function showNext() {
  if (showing || waiting.length === 0) return;
  showing = true;
  const reward = waiting.shift();
  celebrate();

  const card = document.createElement("div");
  card.className = "reward";
  card.setAttribute("role", "status");
  card.innerHTML = `
    ${reward.medal || `<img src="${rootPath()}assets/figures/pixel.svg" alt="" width="64" height="64">`}
    <div><strong>${escapeHtml(reward.title)}</strong><span>${escapeHtml(reward.text)}</span></div>
    <button type="button" class="reward-close" aria-label="Close">&times;</button>`;
  document.body.appendChild(card);

  const close = () => {
    if (!card.isConnected) return;
    clearTimeout(timer);
    card.remove();
    showing = false;
    showNext();
  };
  const timer = setTimeout(close, SHOW_SECONDS * 1000);
  card.querySelector(".reward-close").addEventListener("click", close);
}
